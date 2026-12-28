
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";

import {
  getCategories,
  getProducts,
  type Product,
} from "@/lib/products";

const LIMIT = 12;

export default function ProductBrowser() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const categoryFromUrl = searchParams.get("category") || "all";

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(categoryFromUrl);
  const [page, setPage] = useState(0);

  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  // Sync category with URL
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCategory(categoryFromUrl);
    setPage(0);
  }, [categoryFromUrl]);

  // Fetch categories
  useEffect(() => {
    async function fetchCategories() {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch {
        setError("Unable to load categories.");
      }
    }

    fetchCategories();
  }, []);

  // Fetch products
  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");

        const data = await getProducts(
          LIMIT,
          page * LIMIT,
          search,
          category
        );

        if (!controller.signal.aborted) {
          setProducts(data.products);
          setTotal(data.total);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError("Something went wrong while loading products.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => controller.abort();
  }, [page, search, category, retryCount]);

  // Search handler
  function handleSearch(value: string) {
    setSearch(value);
    setPage(0);
  }

  // Category handler
  function handleCategory(value: string) {
    setCategory(value);
    setPage(0);

    const params = new URLSearchParams(searchParams.toString());

    if (value === "all") {
      params.delete("category");
    } else {
      params.set("category", value);
    }

    const query = params.toString();

    router.push(query ? `/products?${query}` : "/products");
  }

  // Clear filters
  function clearFilters() {
    setSearch("");
    setCategory("all");
    setPage(0);
    router.push("/products");
  }

  const totalPages = Math.ceil(total / LIMIT);

  return (
    <main className="min-h-screen bg-white px-5 py-12 text-black">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400">
            Our Collection
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Explore Products
          </h1>

          <p className="mt-3 text-neutral-500">
            Find the products you are looking for.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row">
          <input
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm outline-none transition focus:border-black md:max-w-md"
          />

          <select
            value={category}
            onChange={(e) => handleCategory(e.target.value)}
            className="rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-black"
          >
            <option value="all">All Categories</option>

            {categories.map((item) => (
              <option key={item} value={item}>
                {item.replaceAll("-", " ")}
              </option>
            ))}
          </select>
        </div>

        {/* Result Count */}
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm text-neutral-500">
            {loading ? "Loading products..." : `${total} products found`}
          </p>

          <p className="text-xs text-neutral-400">
            Showing {products.length} products
          </p>
        </div>

        {/* Error State */}
        {error && (
          <div className="rounded-lg border border-neutral-300 bg-neutral-50 p-5 text-sm">
            <p>{error}</p>

            <button
              onClick={() => setRetryCount((count) => count + 1)}
              className="mt-2 font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}

        {/* Loading Skeleton */}
        {loading && !error && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse overflow-hidden rounded-xl border border-neutral-200"
              >
                <div className="h-56 bg-neutral-100" />

                <div className="space-y-3 p-4">
                  <div className="h-4 w-3/4 rounded bg-neutral-200" />
                  <div className="h-4 w-1/2 rounded bg-neutral-200" />
                  <div className="h-6 w-1/3 rounded bg-neutral-200" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Products */}
        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <Link
                href={`/products/${product.id}`}
                key={product.id}
                className="group overflow-hidden rounded-xl border border-neutral-200 bg-white transition hover:border-black"
              >
                <div className="relative flex h-60 items-center justify-center bg-neutral-50 p-5">
                  <Image
                    src={product.thumbnail}
                    alt={product.title}
                    width={300}
                    height={300}
                    unoptimized
                    className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                  />

                  <span className="absolute left-3 top-3 rounded-md bg-black px-3 py-1 text-xs font-medium capitalize text-white">
                    {product.category}
                  </span>
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-xs text-neutral-400">
                      {product.brand || "MiniMart"}
                    </p>

                    <p className="shrink-0 text-xs text-neutral-500">
                      ★ {product.rating}
                    </p>
                  </div>

                  <h2 className="mt-2 line-clamp-1 font-semibold">
                    {product.title}
                  </h2>

                  <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-neutral-500">
                    {product.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <p className="text-lg font-bold">
                        ${product.price}
                      </p>

                      <p className="text-xs text-neutral-400">
                        {Math.round(product.discountPercentage)}% off
                      </p>
                    </div>

                    <span className="text-sm font-semibold transition group-hover:translate-x-1">
                      View →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && products.length === 0 && (
          <div className="rounded-xl border border-neutral-200 py-20 text-center">
            <h2 className="text-xl font-semibold">
              No products found
            </h2>

            <p className="mt-2 text-sm text-neutral-500">
              Try another search or category.
            </p>

            <button
              onClick={clearFilters}
              className="mt-5 rounded-lg bg-black px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {!loading && !error && totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center gap-5">
            <button
              disabled={page === 0}
              onClick={() => setPage((current) => current - 1)}
              className="rounded-lg border border-neutral-300 px-5 py-2.5 text-sm font-medium transition hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-30"
            >
              Previous
            </button>

            <span className="text-sm text-neutral-500">
              Page {page + 1} of {totalPages}
            </span>

            <button
              disabled={page >= totalPages - 1}
              onClick={() => setPage((current) => current + 1)}
              className="rounded-lg border border-neutral-300 px-5 py-2.5 text-sm font-medium transition hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-30"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
