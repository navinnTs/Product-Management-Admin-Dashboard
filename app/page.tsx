import Link from "next/link";

const categories = [
  { name: "Beauty", description: "Beauty and personal care" },
  { name: "Fragrances", description: "Find your signature scent" },
  { name: "Furniture", description: "Make your space yours" },
  { name: "Groceries", description: "Everyday essentials" },
];

const features = [
  { number: "01", title: "Quality Products", description: "Explore products from a wide range of categories." },
  { number: "02", title: "Easy Shopping", description: "Find what you need with a simple shopping experience." },
  { number: "03", title: "Organized Categories", description: "Browse products without the unnecessary clutter." },
];

export default function Home() {
  return (
    <main className="bg-white text-black">
      {/* Hero */}
      <section className="mx-auto flex min-h-[580px] max-w-7xl flex-col justify-center px-6 py-24">
        <p className="mb-6 text-sm font-semibold uppercase tracking-[0.3em] text-neutral-500">
          Welcome to MiniMart
        </p>

        <h1 className="max-w-4xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
          Everything you need.
          <span className="block text-neutral-400">All in one place.</span>
        </h1>

        <p className="mt-7 max-w-xl text-base leading-7 text-neutral-500">
          Discover a wide range of products, explore different categories,
          and enjoy a simple shopping experience with MiniMart.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/products"
            className="rounded-lg bg-black px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
          >
            Explore Products
          </Link>

          <Link
            href="/categories"
            className="rounded-lg border border-neutral-300 px-7 py-3.5 text-sm font-semibold text-black transition hover:bg-neutral-100"
          >
            Browse Categories
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="border-y border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
                Explore
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">
                Shop by category
              </h2>
            </div>

            <Link
              href="/categories"
              className="text-sm font-semibold underline underline-offset-4"
            >
              View all categories
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => (
              <Link
                key={category.name}
                href="/categories"
                className="group rounded-xl border border-neutral-200 bg-white p-7 transition hover:border-black"
              >
                <span className="text-sm text-neutral-400">
                  0{index + 1}
                </span>

                <h3 className="mt-10 text-xl font-semibold">
                  {category.name}
                </h3>

                <p className="mt-2 text-sm text-neutral-500">
                  {category.description}
                </p>

                <span className="mt-7 inline-block text-sm font-semibold transition group-hover:translate-x-1">
                  Explore →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured section */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
              Discover MiniMart
            </p>

            <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Shopping made simple.
            </h2>

            <p className="mt-6 max-w-lg leading-7 text-neutral-500">
              From everyday essentials to products you have been looking for,
              MiniMart brings everything together in one convenient place.
            </p>

            <Link
              href="/products"
              className="mt-8 inline-block rounded-lg bg-black px-7 py-3.5 text-sm font-semibold text-white hover:bg-neutral-800"
            >
              Discover Products
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex min-h-48 items-end rounded-xl bg-neutral-100 p-6">
              <span className="text-2xl font-bold">Explore.</span>
            </div>

            <div className="mt-10 flex min-h-48 items-end rounded-xl bg-black p-6 text-white">
              <span className="text-2xl font-bold">Discover.</span>
            </div>

            <div className="flex min-h-48 items-end rounded-xl bg-black p-6 text-white">
              <span className="text-2xl font-bold">Choose.</span>
            </div>

            <div className="flex min-h-48 items-end rounded-xl bg-neutral-100 p-6">
              <span className="text-2xl font-bold">Enjoy.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-black text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
            Why MiniMart
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight">
            A better way to explore.
          </h2>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.number} className="border-t border-neutral-700 pt-6">
                <span className="text-sm text-neutral-500">
                  {feature.number}
                </span>

                <h3 className="mt-5 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-neutral-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}