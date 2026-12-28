
import { getCurrentUser } from "@/lib/auth/auth";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

type UserRole = "admin" | "user";

export async function authorize(allowedRoles: UserRole[]) {
  // 1. Check authentication
  const tokenUser = await getCurrentUser();

  if (!tokenUser) {
    return {
      authorized: false,
      status: 401,
      message: "Unauthorized",
      user: null,
    };
  }

  // 2. Connect to database
  await connectDB();

  // 3. Fetch the user's latest role
  const user = await User.findById(tokenUser.id).select("name email role");

  if (!user) {
    return {
      authorized: false,
      status: 401,
      message: "User no longer exists",
      user: null,
    };
  }

  // 4. Check permissions using the database role
  if (!allowedRoles.includes(user.role)) {
    return {
      authorized: false,
      status: 403,
      message: "Forbidden: Insufficient permissions",
      user: null,
    };
  }

  // 5. Authorization successful
  return {
    authorized: true,
    status: 200,
    message: "Authorized",
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
}
