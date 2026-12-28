import Link from "next/link";
import { DEMO_USER } from "@/lib/demo-user";

export default function UserDashboard() {
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-neutral-50 px-5 py-12">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-medium text-neutral-500">
          Your Dashboard
        </p>

        <h1 className="mt-2 text-3xl font-bold text-black">
          Welcome back, {DEMO_USER.name}.
        </h1>

        <p className="mt-3 text-neutral-500">
          Explore products and discover what's available at MiniMart.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <Link
            href="/products"
            className="rounded-xl border border-neutral-200 bg-white p-7 transition hover:border-black"
          >
            <h2 className="text-xl font-semibold text-black">
              Browse Products
            </h2>
            <p className="mt-2 text-sm text-neutral-500">
              Explore our available products.
            </p>
            <span className="mt-6 inline-block text-sm font-semibold text-black">
              Explore →
            </span>
          </Link>

          <Link
            href="/categories"
            className="rounded-xl border border-neutral-200 bg-white p-7 transition hover:border-black"
          >
            <h2 className="text-xl font-semibold text-black">
              Browse Categories
            </h2>
            <p className="mt-2 text-sm text-neutral-500">
              Find products by category.
            </p>
            <span className="mt-6 inline-block text-sm font-semibold text-black">
              Explore →
            </span>
          </Link>
        </div>
      </div>
    </main>
  );
}