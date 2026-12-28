
import { cookies } from "next/headers";

import { verifyAccessToken } from "@/lib/auth/jwt";

export async function getCurrentUser() {
  try {
    // Get cookies from the incoming request
    const cookieStore = await cookies();

    const accessToken = cookieStore.get("accessToken")?.value;

    if (!accessToken) {
      return null;
    }

    // Verify JWT and extract user information
    const payload = verifyAccessToken(accessToken);

    return {
      id: payload.id,
      role: payload.role,
    };
  } catch {
    // Missing, invalid or expired token
    return null;
  }
}
