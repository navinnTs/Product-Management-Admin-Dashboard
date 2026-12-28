
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  getProducts,
  getCategories,
  type Product,
} from "@/lib/products";

type ProductForm = {
  title: string;
  description: string;
  price: string;
  category: string;
  brand: string;
};

const emptyForm: ProductForm = {
  title: "",
  description: "",
  price: "",
  category: "",
  brand: "",
};

export default function ProductsManagement() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [form, setForm] = useState<ProductForm>(emptyForm);
  const [saving, setSaving] = useState(false);

  // Fetch products and categories
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError("");

        const [productData, categoryData] = await Promise.all([
          getProducts(100, 0, "", "all"),
          getCategories(),
        ]);

        setProducts(productData.products);
        setCategories(categoryData);
      } catch {
        setError("Unable to load product data.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  // Search products locally
  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  // Open Add Product modal
  function openAddModal() {
    setEditingProduct(null);
    setForm({
      ...emptyForm,
      category: categories[0] || "",
    });
    setIsModalOpen(true);
  }

  // Open Edit Product modal
  function openEditModal(product: Product) {
    setEditingProduct(product);

    setForm({
      title: product.title,
      description: product.description,
      price: String(product.price),
      category: product.category,
      brand: product.brand || "",
    });

    setIsModalOpen(true);
  }

  // Update form fields
  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = e.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  // Add or update product
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const productData = {
      title: form.title.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      category: form.category,
      brand: form.brand.trim(),
    };

    if (
      !productData.title ||
      !productData.description ||
      !productData.category ||
      !Number.isFinite(productData.price) ||
      productData.price <= 0
    ) {
      return;
    }

    try {
      setSaving(true);

      if (editingProduct) {
        const response = await fetch(
          `https://dummyjson.com/products/${editingProduct.id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(productData),
          }
        );

        if (!response.ok) {
          throw new Error("Failed to update product.");
        }

        const updatedProduct = await response.json();

        setProducts((current) =>
          current.map((product) =>
            product.id === editingProduct.id
              ? { ...product, ...updatedProduct }
              : product
          )
        );
      } else {
        const response = await fetch("https://dummyjson.com/products/add", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(productData),
        });

        if (!response.ok) {
          throw new Error("Failed to add product.");
        }

        const newProduct = await response.json();

        setProducts((current) => [
          {
            ...newProduct,
            thumbnail: "",
            images: [],
            discountPercentage: 0,
            rating: 0,
            stock: 0,
          },
          ...current,
        ]);
      }

      setIsModalOpen(false);
      setForm(emptyForm);
      setEditingProduct(null);
    } catch {
      setError("Unable to save product. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  // Delete product
  async function handleDelete(product: Product) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.title}"?`
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `https://dummyjson.com/products/${product.id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete product.");
      }

      setProducts((current) =>
        current.filter((item) => item.id !== product.id)
      );
    } catch {
      setError("Unable to delete product.");
    }
  }

  return (
    <section className="space-y-6 text-black">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold">Products</h2>
          <p className="mt-1 text-sm text-neutral-500">
            Manage your store products.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
        >
          + Add Product
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-neutral-200 p-5">
          <p className="text-sm text-neutral-500">Total Products</p>
          <h3 className="mt-2 text-3xl font-bold">
            {products.length}
          </h3>
        </div>

        <div className="rounded-xl border border-neutral-200 p-5">
          <p className="text-sm text-neutral-500">Categories</p>
          <h3 className="mt-2 text-3xl font-bold">
            {categories.length}
          </h3>
        </div>
      </div>

      {/* Search */}
      <div>
        <input
          type="search"
          placeholder="Search products by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-black sm:max-w-md"
        />
      </div>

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

      {/* Product Table */}
      <div className="overflow-hidden rounded-xl border border-neutral-200">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left text-sm">
            <thead className="border-b border-neutral-200 bg-neutral-50">
              <tr>
                <th className="px-5 py-4 font-semibold">Product</th>
                <th className="px-5 py-4 font-semibold">Category</th>
                <th className="px-5 py-4 font-semibold">Price</th>
                <th className="px-5 py-4 font-semibold">Stock</th>
                <th className="px-5 py-4 text-right font-semibold">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-neutral-200">
              {loading ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-12 text-center text-neutral-500"
                  >
                    Loading products...
                  </td>
                </tr>
              ) : filteredProducts.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-12 text-center text-neutral-500"
                  >
                    No products found.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="transition hover:bg-neutral-50"
                  >
                    <td className="px-5 py-4">
                      <div className="font-semibold">
                        {product.title}
                      </div>
                      <p className="mt-1 text-xs text-neutral-400">
                        {product.brand || "No brand"}
                      </p>
                    </td>

                    <td className="px-5 py-4 capitalize text-neutral-600">
                      {product.category.replaceAll("-", " ")}
                    </td>

                    <td className="px-5 py-4 font-medium">
                      ${product.price.toFixed(2)}
                    </td>

                    <td className="px-5 py-4">
                      {product.stock}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-3">
                        <button
                          onClick={() => openEditModal(product)}
                          className="font-medium underline underline-offset-4"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(product)}
                          className="font-medium text-neutral-500 underline underline-offset-4 hover:text-black"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-neutral-200 px-5 py-4 text-xs text-neutral-500">
          Showing {filteredProducts.length} of {products.length} products
        </div>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-bold">
                {editingProduct ? "Edit Product" : "Add Product"}
              </h3>

              <button
                onClick={() => setIsModalOpen(false)}
                className="text-2xl text-neutral-500 hover:text-black"
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Product Name
                </label>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-black"
                  placeholder="Enter product name"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Description
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows={3}
                  className="w-full resize-none rounded-lg border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-black"
                  placeholder="Enter product description"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Price ($)
                  </label>
                  <input
                    name="price"
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={form.price}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-black"
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Brand
                  </label>
                  <input
                    name="brand"
                    value={form.brand}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-black"
                    placeholder="Enter brand"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Category
                </label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-black"
                >
                  <option value="" disabled>
                    Select category
                  </option>

                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item.replaceAll("-", " ")}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col-reverse gap-3 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-neutral-300 px-5 py-3 text-sm font-semibold hover:bg-neutral-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-neutral-800 disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingProduct
                      ? "Save Changes"
                      : "Add Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
