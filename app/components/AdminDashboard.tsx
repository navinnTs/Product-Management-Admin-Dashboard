
"use client";

import { useState } from "react";
import ProductsManagement from "./admin/ProductsManagement";
import UsersManagement from "./admin/UsersManagement";
import CategoriesManagement from "./admin/CategoriesMangement";
import OrdersManagement from "./admin/OrdersManagement";

const menuItems = [
  "Overview",
  "Users",
  "Products",
  "Categories",
  "Orders",
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-neutral-50">

      {/* Desktop Sidebar */}
      <aside className="hidden w-60 shrink-0 border-r border-neutral-200 bg-white p-5 md:block">
        <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-neutral-400">
          Administration
        </p>

        <div className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item}
              onClick={() => setActiveTab(item)}
              className={`w-full rounded-lg px-4 py-3 text-left text-sm font-medium transition ${
                activeTab === item
                  ? "bg-black text-white"
                  : "text-neutral-600 hover:bg-neutral-100 hover:text-black"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-12 border-t border-neutral-200 pt-5">
          <p className="text-xs text-neutral-400">Logged in as</p>
          <p className="mt-1 text-sm font-semibold text-black">
            Administrator
          </p>
        </div>
      </aside>

      {/* Mobile Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex border-t border-neutral-200 bg-white md:hidden">
        {menuItems.map((item) => (
          <button
            key={item}
            onClick={() => setActiveTab(item)}
            className={`flex-1 px-1 py-4 text-xs font-medium ${
              activeTab === item
                ? "bg-black text-white"
                : "text-neutral-500"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <main className="min-w-0 flex-1 p-5 pb-24 sm:p-8">

        {/* Page Heading */}
        <div className="mb-8">
          <p className="text-sm text-neutral-500">
            Admin Dashboard
          </p>

          <h1 className="mt-1 text-3xl font-bold text-black">
            {activeTab}
          </h1>

          <p className="mt-2 text-sm text-neutral-500">
            Manage your MiniMart {activeTab.toLowerCase()}.
          </p>
        </div>

        {/* Overview */}
        {activeTab === "Overview" && <Overview />}

        {/* Users */}
        {activeTab === "Users" &&<UsersManagement />}

        {/* Products */}
        {activeTab === "Products" && (
          <ProductsManagement />
        )}

        {/* Categories */}
        {activeTab === "Categories" && <CategoriesManagement />}

        {/* Orders */}
        {activeTab === "Orders" && <OrdersManagement />}

      </main>
    </div>
  );
}

/* Overview Component */
function Overview() {
  const stats = [
    { label: "Total Users", value: "—" },
    { label: "Total Products", value: "—" },
    { label: "Categories", value: "—" },
    { label: "Total Orders", value: "—" },
  ];

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-neutral-200 bg-white p-6"
          >
            <p className="text-sm text-neutral-500">
              {stat.label}
            </p>

            <p className="mt-4 text-3xl font-bold text-black">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-neutral-200 bg-white p-6">
        <h2 className="font-semibold text-black">
          Welcome to MiniMart
        </h2>

        <p className="mt-2 text-sm leading-6 text-neutral-500">
          Use the sidebar to manage users, products, categories,
          and orders. Dashboard statistics will be connected
          to the API later.
        </p>
      </div>
    </>
  );
}

/* Placeholder Component */
function Placeholder({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-10 text-center">
      <h2 className="text-xl font-semibold text-black">
        {title}
      </h2>

      <p className="mt-2 text-sm text-neutral-500">
        {description}
      </p>

      <p className="mt-6 text-xs text-neutral-400">
        This section functionality will be implemented next.
      </p>
    </div>
  );
}
