
import Link from "next/link"
import {
    ArrowRight,
    Package,
    Users,
    ShoppingCart,
    ChartNoAxesCombined,
} from "lucide-react"

const features = [
    {
        title: "Products",
        description: "Manage your store inventory, update product details, and control listings.",
        icon: Package,
        href: "/products",
    },
    {
        title: "Categories",
        description: "Organize products into categories for easier management.",
        icon: ShoppingCart,
        href: "/categories",
    },
    {
        title: "Users",
        description: "View and manage users registered in your application.",
        icon: Users,
        href: "/users",
    },
    {
        title: "Orders",
        description: "Keep track of customer orders and their details.",
        icon: ChartNoAxesCombined,
        href: "/orders",
    },
]

export default function Home() {
    return (
        <main className="min-h-screen bg-slate-50">

            <section className="mx-auto max-w-7xl px-6 py-20">

                {/* Hero */}
                <div className="max-w-3xl">
                    <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-600">
                        Admin Dashboard
                    </p>

                    <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                        Welcome to MiniMart.
                        <span className="block text-blue-600">
                            Manage your store with ease.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-2xl leading-7 text-slate-500">
                        Your central workspace for managing products, categories,
                        users, and orders. Everything you need to keep your store
                        organized in one place.
                    </p>

                    <Link
                        href="/products"
                        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
                    >
                        Manage Products
                        <ArrowRight size={18} />
                    </Link>
                </div>

                {/* Feature Cards */}
                <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature) => {
                        const Icon = feature.icon

                        return (
                            <Link
                                key={feature.title}
                                href={feature.href}
                                className="group rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
                            >
                                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                                    <Icon size={24} />
                                </div>

                                <h2 className="text-lg font-semibold text-slate-900">
                                    {feature.title}
                                </h2>

                                <p className="mt-2 text-sm leading-6 text-slate-500">
                                    {feature.description}
                                </p>

                                <div className="mt-5 flex items-center gap-2 text-sm font-medium text-blue-600">
                                    Explore
                                    <ArrowRight size={16} />
                                </div>
                            </Link>
                        )
                    })}
                </div>

            </section>
        </main>
    )
}
