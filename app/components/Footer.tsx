import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center">
        <div>
          <Link href="/" className="text-xl font-black">
            MiniMart.
          </Link>
          <p className="mt-2 text-sm text-neutral-500">
            Everything you need, all in one place.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-sm text-neutral-500">
          <Link href="/" className="hover:text-black">Home</Link>
          <Link href="/products" className="hover:text-black">Products</Link>
          <Link href="/categories" className="hover:text-black">Categories</Link>
          <Link href="/dashboard" className="hover:text-black">Dashboard</Link>
        </div>
      </div>

      <div className="border-t border-neutral-200 px-6 py-5 text-center text-xs text-neutral-400">
        © {new Date().getFullYear()} MiniMart. All rights reserved.
      </div>
    </footer>
  );
}