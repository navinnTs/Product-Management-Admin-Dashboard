
import Link from "next/link";

const API_URL = "https://dummyjson.com";

type Category = {
  slug: string;
  name: string;
  url: string;
};

async function getCategories(): Promise<Category[]> {
  const response = await fetch(`${API_URL}/products/categories`);

  if (!response.ok) {
    throw new Error("Failed to fetch categories.");
  }

  return response.json();
}

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <main className="min-h-screen bg-white px-4 py-12 text-black sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-neutral-500">
            Explore MiniMart
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            Shop by Category
          </h1>

          <p className="mt-3 max-w-xl text-neutral-600">
            Explore our collection and find products that match your needs.
          </p>
        </div>

        {categories.length === 0 ? (
          <p className="text-neutral-600">No categories found.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/products?category=${encodeURIComponent(category.slug)}`}
                className="group rounded-xl border border-neutral-200 p-6 transition hover:border-black hover:bg-black hover:text-white"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-neutral-500 group-hover:text-neutral-300">
                    Category
                  </span>

                  <span className="text-xl transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </div>

                <h2 className="text-lg font-semibold capitalize">
                  {category.name}
                </h2>

                <p className="mt-2 text-sm text-neutral-500 group-hover:text-neutral-300">
                  Browse products
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
