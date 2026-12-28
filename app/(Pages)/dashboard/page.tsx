
import { redirect } from "next/navigation";
import { authorize } from "@/lib/auth/authorize";
import AdminDashboard from "@/app/components/AdminDashboard";

export default async function DashboardPage() {
  const auth = await authorize(["admin"]);

  if (!auth.authorized) {
    if (auth.status === 401) {
      redirect("/login");
    }

    redirect("/");
  }

  return <AdminDashboard />;
}
