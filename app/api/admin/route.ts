
import { NextResponse } from "next/server";
import { authorize } from "@/lib/auth/authorize";

export async function GET() {
  const auth = await authorize(["admin"]);

  if (!auth.authorized) {
    return NextResponse.json(
      {
        success: false,
        message: auth.message,
      },
      { status: auth.status }
    );
  }

  return NextResponse.json({
    success: true,
    message: "Welcome to the admin area",
    user: auth.user,
  });
}
