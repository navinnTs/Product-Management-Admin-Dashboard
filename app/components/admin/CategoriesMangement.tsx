
"use client";

import { useEffect, useMemo, useState } from "react";
import { getCategories } from "@/lib/products";

type Category = {
  slug: string;
  name: string;
  url: string;
};

export default function CategoriesManagement() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch categories
  useEffect(() => {
    async function fetchCategories() {
      try {
        setLoading(true);
        setError("");

        const data = await getCategories();

        const formattedCategories = data.map((item) => ({
          slug: item,
          name: item
            .split("-")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" "),
          url: `https://dummyjson.com/products/category/${item}`,
        }));

        setCategories(formattedCategories);
      } catch {
        setError("Unable to load categories.");
      } finally {
        setLoading(false);
      }
    }

    fetchCategories();
  }, []);

  // Search categories
  const filteredCategories = useMemo(() => {
    return categories.filter((category) =>
      category.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [categories, search]);

  // Add category
  function handleAddCategory(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const name = newCategory.trim();

    if (!name) return;

    const slug = name.toLowerCase().trim().replace(/\s+/g, "-");

    const alreadyExists = categories.some(
      (category) => category.slug === slug
    );

    if (alreadyExists) {
      setError("This category already exists.");
      return;
    }

    const category: Category = {
      slug,
      name: name
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" "),
      url: `https://dummyjson.com/products/category/${slug}`,
    };

    setCategories((current) => [...current, category]);
    setNewCategory("");
    setIsModalOpen(false);
    setError("");
  }

  // Delete category
  function handleDeleteCategory(slug: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmed) return;

    setCategories((current) =>
      current.filter((category) => category.slug !== slug)
    );
  }

  return (
    <section className="space-y-6 text-black">

      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold">Categories</h2>
          <p className="mt-1 text-sm text-neutral-500">
            Organize and manage your product categories.
          </p>
        </div>

        <button
          onClick={() => {
            setError("");
            setNewCategory("");
            setIsModalOpen(true);
          }}
          className="rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-neutral-800"
        >
          + Add Category
        </button>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <p className="text-sm text-neutral-500">Total Categories</p>
          <h3 className="mt-2 text-3xl font-bold">
            {categories.length}
          </h3>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <p className="text-sm text-neutral-500">Search Results</p>
          <h3 className="mt-2 text-3xl font-bold">
            {filteredCategories.length}
          </h3>
        </div>
      </div>

      {/* Search */}
      <input
        type="search"
        placeholder="Search categories..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-black sm:max-w-md"
      />

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-neutral-300 bg-neutral-50 p-4 text-sm">
          {error}
          <button
            onClick={() => setError("")}
            className="ml-3 font-semibold underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Category Table */}
      <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[550px] text-left text-sm">
            <thead className="border-b border-neutral-200 bg-neutral-50">
              <tr>
                <th className="px-5 py-4 font-semibold">Category</th>
                <th className="px-5 py-4 font-semibold">Slug</th>
                <th className="px-5 py-4 text-right font-semibold">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-neutral-200">
              {loading ? (
                <tr>
                  <td
                    colSpan={3}
                    className="px-5 py-12 text-center text-neutral-500"
                  >
                    Loading categories...
                  </td>
                </tr>
              ) : filteredCategories.length === 0 ? (
                <tr>
                  <td
                    colSpan={3}
                    className="px-5 py-12 text-center text-neutral-500"
                  >
                    No categories found.
                  </td>
                </tr>
              ) : (
                filteredCategories.map((category) => (
                  <tr
                    key={category.slug}
                    className="transition hover:bg-neutral-50"
                  >
                    <td className="px-5 py-4 font-semibold">
                      {category.name}
                    </td>

                    <td className="px-5 py-4 text-neutral-500">
                      {category.slug}
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() =>
                          handleDeleteCategory(category.slug)
                        }
                        className="font-medium text-neutral-600 underline underline-offset-4 hover:text-black"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-neutral-200 px-5 py-4 text-xs text-neutral-500">
          Showing {filteredCategories.length} of {categories.length} categories
        </div>
      </div>

      {/* Add Category Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-bold">Add Category</h3>

              <button
                onClick={() => setIsModalOpen(false)}
                aria-label="Close modal"
                className="text-2xl text-neutral-500 hover:text-black"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddCategory}>
              <label className="mb-2 block text-sm font-medium">
                Category Name
              </label>

              <input
                type="text"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                placeholder="e.g. Electronics"
                required
                className="w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-black"
              />

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-neutral-300 px-5 py-3 text-sm font-semibold hover:bg-neutral-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-neutral-800"
                >
                  Add Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
