
"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

type CartProduct = {
  id: number;
  title: string;
  price: number;
  quantity: number;
  total: number;
  discountPercentage: number;
  discountedTotal: number;
  thumbnail: string;
};

type Cart = {
  id: number;
  userId: number;
  total: number;
  discountedTotal: number;
  totalProducts: number;
  totalQuantity: number;
  products: CartProduct[];
};

type User = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address?: {
    address: string;
    city: string;
    state: string;
    country: string;
  };
};

type Order = Cart & {
  customer: User | undefined;
};

type ApiResponse<T> = {
  carts?: T[];
  users?: T[];
};

const ITEMS_PER_PAGE = 10;

const formatPrice = (price: number) =>
  `$${price.toFixed(2)}`;

const getDemoStatus = (id: number) => {
  const statuses = ["Pending", "Processing", "Delivered"];
  return statuses[id % statuses.length];
};

export default function OrdersManagement() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchOrders() {
      try {
        setLoading(true);
        setError("");

        const [cartResponse, userResponse] = await Promise.all([
          fetch("https://dummyjson.com/carts?limit=100", {
            signal: controller.signal,
          }),
          fetch("https://dummyjson.com/users?limit=100", {
            signal: controller.signal,
          }),
        ]);

        if (!cartResponse.ok || !userResponse.ok) {
          throw new Error("Failed to fetch order data.");
        }

        const cartData: ApiResponse<Cart> = await cartResponse.json();
        const userData: ApiResponse<User> = await userResponse.json();

        const users = userData.users ?? [];
        const carts = cartData.carts ?? [];

        const userMap = new Map(
          users.map((user) => [user.id, user])
        );

        const formattedOrders: Order[] = carts.map((cart) => ({
          ...cart,
          customer: userMap.get(cart.userId),
        }));

        setOrders(formattedOrders);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchOrders();

    return () => controller.abort();
  }, []);

  const filteredOrders = useMemo(() => {
    const query = search.toLowerCase().trim();

    return orders.filter((order) => {
      const customerName = order.customer
        ? `${order.customer.firstName} ${order.customer.lastName}`
        : "";

      return (
        String(order.id).includes(query) ||
        customerName.toLowerCase().includes(query) ||
        order.customer?.email.toLowerCase().includes(query)
      );
    });
  }, [orders, search]);

  const totalPages = Math.ceil(
    filteredOrders.length / ITEMS_PER_PAGE
  );

  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  function handleSearch(value: string) {
    setSearch(value);
    setCurrentPage(1);
  }

  return (
    <section>
      {/* Summary */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          title="Total Orders"
          value={orders.length}
        />
        <SummaryCard
          title="Total Products Sold"
          value={orders.reduce(
            (total, order) => total + order.totalQuantity,
            0
          )}
        />
        <SummaryCard
          title="Total Order Value"
          value={formatPrice(
            orders.reduce(
              (total, order) => total + order.discountedTotal,
              0
            )
          )}
        />
      </div>

      {/* Orders Table */}
      <div className="rounded-xl border border-neutral-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-neutral-200 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-black">
              All Orders
            </h2>
            <p className="mt-1 text-sm text-neutral-500">
              Manage and review customer orders.
            </p>
          </div>

          <input
            type="text"
            placeholder="Search order or customer..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full rounded-lg border border-neutral-300 px-4 py-2.5 text-sm outline-none transition focus:border-black sm:max-w-xs"
          />
        </div>

        {loading ? (
          <div className="p-12 text-center text-sm text-neutral-500">
            Loading orders...
          </div>
        ) : error ? (
          <div className="p-12 text-center">
            <p className="text-sm text-red-600">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-3 text-sm font-semibold underline"
            >
              Try again
            </button>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="p-12 text-center text-sm text-neutral-500">
            No orders found.
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left">
                <thead className="bg-neutral-50 text-xs uppercase tracking-wide text-neutral-500">
                  <tr>
                    <th className="px-5 py-4">Order ID</th>
                    <th className="px-5 py-4">Customer</th>
                    <th className="px-5 py-4">Products</th>
                    <th className="px-5 py-4">Total</th>
                    <th className="px-5 py-4">Demo Status</th>
                    <th className="px-5 py-4">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-neutral-100">
                  {paginatedOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="transition hover:bg-neutral-50"
                    >
                      <td className="px-5 py-4 text-sm font-semibold text-black">
                        #{order.id}
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-black">
                          {order.customer
                            ? `${order.customer.firstName} ${order.customer.lastName}`
                            : "Unknown customer"}
                        </p>
                        <p className="mt-1 text-xs text-neutral-500">
                          {order.customer?.email ?? "No email"}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm text-neutral-600">
                        {order.totalProducts} products
                        <p className="mt-1 text-xs text-neutral-400">
                          {order.totalQuantity} items
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm font-semibold text-black">
                        {formatPrice(order.discountedTotal)}
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={getDemoStatus(order.id)} />
                      </td>

                      <td className="px-5 py-4">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="text-sm font-semibold text-black underline underline-offset-4 hover:text-neutral-500"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex flex-col gap-3 border-t border-neutral-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-neutral-500">
                Showing{" "}
                {(currentPage - 1) * ITEMS_PER_PAGE + 1}-
                {Math.min(
                  currentPage * ITEMS_PER_PAGE,
                  filteredOrders.length
                )}{" "}
                of {filteredOrders.length} orders
              </p>

              <div className="flex items-center gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() =>
                    setCurrentPage((page) => page - 1)
                  }
                  className="rounded-lg border border-neutral-300 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                <span className="text-sm text-neutral-600">
                  {currentPage} / {totalPages}
                </span>

                <button
                  disabled={currentPage === totalPages}
                  onClick={() =>
                    setCurrentPage((page) => page + 1)
                  }
                  className="rounded-lg border border-neutral-300 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Demo Notice */}
      <p className="mt-4 text-xs text-neutral-400">
        Demo data from DummyJSON. Order statuses are illustrative
        and are not provided by the API.
      </p>

      {/* Order Details Modal */}
      {selectedOrder && (
        <OrderDetailsModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
        />
      )}
    </section>
  );
}

function SummaryCard({
  title,
  value,
}: {
  title: string;
  value: string | number;
}) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-5">
      <p className="text-sm text-neutral-500">{title}</p>
      <h3 className="mt-3 text-2xl font-bold text-black">
        {value}
      </h3>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  return (
    <span className="inline-flex rounded-full border border-neutral-300 bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700">
      {status}
    </span>
  );
}

function OrderDetailsModal({
  order,
  onClose,
}: {
  order: Order;
  onClose: () => void;
}) {
  const customer = order.customer;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="flex items-start justify-between border-b border-neutral-200 pb-5">
          <div>
            <p className="text-sm text-neutral-500">
              Order Details
            </p>
            <h2 className="mt-1 text-2xl font-bold text-black">
              Order #{order.id}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg border border-neutral-200 px-3 py-1.5 text-sm hover:bg-neutral-100"
          >
            Close
          </button>
        </div>

        {/* Customer Information */}
        <div className="mt-6">
          <h3 className="mb-3 font-semibold text-black">
            Customer Information
          </h3>

          <div className="grid gap-3 rounded-xl bg-neutral-50 p-4 sm:grid-cols-2">
            <DetailItem
              label="Name"
              value={
                customer
                  ? `${customer.firstName} ${customer.lastName}`
                  : "Unknown"
              }
            />
            <DetailItem
              label="Email"
              value={customer?.email ?? "Not available"}
            />
            <DetailItem
              label="Phone"
              value={customer?.phone ?? "Not available"}
            />
            <DetailItem
              label="Address"
              value={
                customer?.address
                  ? `${customer.address.address}, ${customer.address.city}, ${customer.address.country}`
                  : "Not available"
              }
            />
          </div>
        </div>

        {/* Products */}
        <div className="mt-6">
          <h3 className="mb-3 font-semibold text-black">
            Ordered Products
          </h3>

          <div className="divide-y divide-neutral-200 rounded-xl border border-neutral-200">
            {order.products.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-3 p-4"
              >
                <Image
                  src={product.thumbnail}
                  alt={product.title}
                  width={56}
                  height={56}
                  unoptimized
                  className="h-14 w-14 rounded-lg border border-neutral-200 object-contain"
                />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-black">
                    {product.title}
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">
                    {formatPrice(product.price)} × {product.quantity}
                  </p>
                </div>

                <p className="shrink-0 text-sm font-semibold text-black">
                  {formatPrice(product.discountedTotal)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="mt-6 rounded-xl bg-neutral-50 p-4">
          <div className="flex justify-between py-2 text-sm text-neutral-600">
            <span>Total Products</span>
            <span>{order.totalProducts}</span>
          </div>

          <div className="flex justify-between py-2 text-sm text-neutral-600">
            <span>Total Quantity</span>
            <span>{order.totalQuantity}</span>
          </div>

          <div className="flex justify-between border-t border-neutral-200 pt-4 text-base font-bold text-black">
            <span>Discounted Total</span>
            <span>{formatPrice(order.discountedTotal)}</span>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-sm text-neutral-500">
            Demo Status
          </span>
          <StatusBadge status={getDemoStatus(order.id)} />
        </div>
      </div>
    </div>
  );
}

function DetailItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="min-w-0">
      <p className="text-xs text-neutral-500">{label}</p>
      <p className="mt-1 break-words text-sm font-medium text-black">
        {value}
      </p>
    </div>
  );
}
