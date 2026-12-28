
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
};

async function getProduct(id: string): Promise<Product | null> {
  try {
    const response = await fetch(
      `https://dummyjson.com/products/${id}`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      return null;
    }

    return await response.json();
  } catch {
    return null;
  }
}

export default async function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    notFound();
  }

  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white px-5 py-12 text-black">
      <div className="mx-auto max-w-6xl">

        <Link
          href="/products"
          className="text-sm text-neutral-500 hover:text-black"
        >
          ← Back to Products
        </Link>

        <div className="mt-8 grid gap-12 md:grid-cols-2">

          {/* Product Image */}
          <div className="flex min-h-[400px] items-center justify-center rounded-2xl border border-neutral-200 bg-neutral-50 p-8">
            <Image
              src={product.thumbnail}
              alt={product.title}
              width={500}
              height={500}
              unoptimized
              className="max-h-[400px] w-full object-contain"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">

            <p className="text-sm font-medium uppercase tracking-widest text-neutral-400">
              {product.category}
            </p>

            <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
              {product.title}
            </h1>

            <p className="mt-3 text-sm text-neutral-500">
              Brand: {product.brand || "MiniMart"}
            </p>

            <div className="mt-5 flex items-center gap-4">
              <span className="text-3xl font-bold">
                ${product.price}
              </span>

              <span className="rounded-md bg-neutral-100 px-3 py-1 text-sm font-medium">
                {Math.round(product.discountPercentage)}% OFF
              </span>
            </div>

            <p className="mt-5 text-sm leading-7 text-neutral-600">
              {product.description}
            </p>

            <div className="mt-6 flex gap-6 border-y border-neutral-200 py-5 text-sm">
              <div>
                <p className="text-neutral-400">Rating</p>
                <p className="mt-1 font-semibold">
                  ★ {product.rating}
                </p>
              </div>

              <div>
                <p className="text-neutral-400">Stock</p>
                <p className="mt-1 font-semibold">
                  {product.stock} units
                </p>
              </div>

              <div>
                <p className="text-neutral-400">Product ID</p>
                <p className="mt-1 font-semibold">
                  #{product.id}
                </p>
              </div>
            </div>

            <p className="mt-6 text-sm font-medium">
              {product.stock > 0
                ? "In Stock"
                : "Out of Stock"}
            </p>

            <Link
              href="/products"
              className="mt-6 rounded-lg bg-black px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-neutral-800"
            >
              Continue Shopping
            </Link>

          </div>
        </div>
      </div>
    </main>
  );
}
