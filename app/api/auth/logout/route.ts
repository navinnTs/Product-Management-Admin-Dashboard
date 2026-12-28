
import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";
import RefreshSession from "@/models/RefreshSession";
import { hashToken } from "@/lib/auth/hash";

export async function POST(request: NextRequest) {
  try {
    // 1. Get refresh token from cookie
    const refreshToken = request.cookies.get("refreshToken")?.value;

    // 2. Revoke the session in MongoDB
    if (refreshToken) {
      await connectDB();

      const tokenHash = hashToken(refreshToken);

      await RefreshSession.findOneAndUpdate(
        {
          tokenHash,
          revokedAt: null,
        },
        {
          $set: { revokedAt: new Date() },
        }
      );
    }

    // 3. Create logout response
    const response = NextResponse.json(
      {
        success: true,
        message: "Logged out successfully",
      },
      { status: 200 }
    );

    // 4. Clear both cookies
    response.cookies.set("accessToken", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });

    response.cookies.set("refreshToken", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });

    return response;
  } catch (error) {
    console.error("Logout error:", error);

    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
