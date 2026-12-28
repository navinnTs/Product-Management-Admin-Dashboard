
import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";
import RefreshSession from "@/models/RefreshSession";

import {
  createAccessToken,
  createRefreshToken,
  verifyRefreshToken,
} from "@/lib/auth/jwt";

import { hashToken } from "@/lib/auth/hash";

export async function POST(request: NextRequest) {
  try {
    // 1. Get refresh token from cookie
    const refreshToken = request.cookies.get("refreshToken")?.value;

    if (!refreshToken) {
      return NextResponse.json(
        { success: false, message: "Refresh token missing" },
        { status: 401 }
      );
    }

    // 2. Verify JWT signature and expiration
    let payload;

    try {
      payload = verifyRefreshToken(refreshToken);
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid or expired refresh token" },
        { status: 401 }
      );
    }

    // 3. Connect to MongoDB
    await connectDB();

    // 4. Hash token and find its session
    const tokenHash = hashToken(refreshToken);

    const session = await RefreshSession.findOne({
      tokenHash,
      userId: payload.id,
      revokedAt: null,
      expiresAt: { $gt: new Date() },
    });

    if (!session) {
      return NextResponse.json(
        { success: false, message: "Refresh session is invalid or expired" },
        { status: 401 }
      );
    }

    // 5. Generate new tokens
    const newPayload = {
      id: payload.id,
      role: payload.role,
    };

    const newAccessToken = createAccessToken(newPayload);
    const newRefreshToken = createRefreshToken(newPayload);

    // 6. Rotate refresh session
    session.tokenHash = hashToken(newRefreshToken);
    session.expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await session.save();

    // 7. Create response
    const response = NextResponse.json(
      {
        success: true,
        message: "Tokens refreshed successfully",
      },
      { status: 200 }
    );

    // 8. Replace old cookies with new cookies
    const isProduction = process.env.NODE_ENV === "production";

    response.cookies.set("accessToken", newAccessToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: "lax",
      path: "/",
      maxAge: 15 * 60,
    });

    response.cookies.set("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;
  } catch (error) {
    console.error("Refresh error:", error);

    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
