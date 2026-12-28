
"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";

type User = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
  phone: string;
  age: number;
  gender: string;
  username: string;
  company?: {
    name: string;
    title: string;
  };
  address?: {
    city: string;
    country: string;
  };
};

type UsersResponse = {
  users: User[];
  total: number;
  skip: number;
  limit: number;
};

const LIMIT = 12;

export default function UsersManagement() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [page, setPage] = useState(0);

  // Fetch users
  useEffect(() => {
    async function fetchUsers() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://dummyjson.com/users?limit=100"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users.");
        }

        const data: UsersResponse = await response.json();
        setUsers(data.users);
      } catch {
        setError("Unable to load users. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  // Search users
  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return users.filter((user) => {
      const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();

      return (
        fullName.includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.username.toLowerCase().includes(query)
      );
    });
  }, [users, search]);

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / LIMIT);

  const paginatedUsers = filteredUsers.slice(
    page * LIMIT,
    (page + 1) * LIMIT
  );

  function handleSearch(value: string) {
    setSearch(value);
    setPage(0);
  }

  return (
    <section className="space-y-6 text-black">

      {/* Heading */}
      <div>
        <h2 className="text-2xl font-bold">Users</h2>
        <p className="mt-1 text-sm text-neutral-500">
          View and manage your registered users.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <p className="text-sm text-neutral-500">Total Demo Users</p>
          <h3 className="mt-2 text-3xl font-bold">
            {users.length}
          </h3>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <p className="text-sm text-neutral-500">Filtered Results</p>
          <h3 className="mt-2 text-3xl font-bold">
            {filteredUsers.length}
          </h3>
        </div>
      </div>

      {/* Search */}
      <input
        type="search"
        value={search}
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Search by name, email or username..."
        className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-black sm:max-w-md"
      />

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-neutral-300 bg-neutral-50 p-4 text-sm">
          {error}
        </div>
      )}

      {/* Users Table */}
      <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="border-b border-neutral-200 bg-neutral-50">
              <tr>
                <th className="px-5 py-4 font-semibold">User</th>
                <th className="px-5 py-4 font-semibold">Username</th>
                <th className="px-5 py-4 font-semibold">Phone</th>
                <th className="px-5 py-4 font-semibold">Account</th>
                <th className="px-5 py-4 text-right font-semibold">
                  Action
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
                    Loading users...
                  </td>
                </tr>
              ) : paginatedUsers.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-12 text-center text-neutral-500"
                  >
                    No users found.
                  </td>
                </tr>
              ) : (
                paginatedUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-neutral-50">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <Image
                          src={user.image}
                          alt={`${user.firstName} ${user.lastName}`}
                          width={40}
                          height={40}
                          unoptimized
                          className="h-10 w-10 rounded-full border border-neutral-200 object-cover"
                        />

                        <div>
                          <p className="font-semibold">
                            {user.firstName} {user.lastName}
                          </p>
                          <p className="mt-1 text-xs text-neutral-500">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-neutral-600">
                      @{user.username}
                    </td>

                    <td className="px-5 py-4 text-neutral-600">
                      {user.phone}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-full border border-neutral-300 px-3 py-1 text-xs font-medium">
                        Demo account
                      </span>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => setSelectedUser(user)}
                        className="font-semibold underline underline-offset-4 hover:text-neutral-500"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-neutral-200 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-xs text-neutral-500">
            Showing {paginatedUsers.length} of {filteredUsers.length} users
          </p>

          {totalPages > 1 && (
            <div className="flex items-center gap-3">
              <button
                disabled={page === 0}
                onClick={() => setPage((current) => current - 1)}
                className="rounded-lg border border-neutral-300 px-4 py-2 text-xs font-medium disabled:opacity-30"
              >
                Previous
              </button>

              <span className="text-xs text-neutral-500">
                {page + 1} / {totalPages}
              </span>

              <button
                disabled={page >= totalPages - 1}
                onClick={() => setPage((current) => current + 1)}
                className="rounded-lg border border-neutral-300 px-4 py-2 text-xs font-medium disabled:opacity-30"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>

      {/* User Details Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-xl bg-white p-6 shadow-xl">

            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-bold">User Details</h3>

              <button
                onClick={() => setSelectedUser(null)}
                aria-label="Close modal"
                className="text-2xl text-neutral-500 hover:text-black"
              >
                ×
              </button>
            </div>

            <div className="flex flex-col items-center border-b border-neutral-200 pb-6 text-center">
              <Image
                src={selectedUser.image}
                alt={`${selectedUser.firstName} ${selectedUser.lastName}`}
                width={80}
                height={80}
                unoptimized
                className="h-20 w-20 rounded-full border border-neutral-200 object-cover"
              />

              <h4 className="mt-3 text-lg font-bold">
                {selectedUser.firstName} {selectedUser.lastName}
              </h4>

              <p className="text-sm text-neutral-500">
                {selectedUser.email}
              </p>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <Detail label="Username" value={selectedUser.username} />
              <Detail label="Phone" value={selectedUser.phone} />
              <Detail label="Age" value={String(selectedUser.age)} />
              <Detail label="Gender" value={selectedUser.gender} />
              <Detail
                label="Company"
                value={selectedUser.company?.name || "Not available"}
              />
              <Detail
                label="Job Title"
                value={selectedUser.company?.title || "Not available"}
              />
              <Detail
                label="Location"
                value={
                  selectedUser.address
                    ? `${selectedUser.address.city}, ${selectedUser.address.country}`
                    : "Not available"
                }
              />
            </div>

            <button
              onClick={() => setSelectedUser(null)}
              className="mt-7 w-full rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-neutral-800"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-neutral-100 pb-3">
      <span className="text-neutral-500">{label}</span>
      <span className="text-right font-medium">{value}</span>
    </div>
  );
}
