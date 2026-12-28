
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export default function Signup() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    if (password.length < 8) {
      toast.error("Password must contain at least 8 characters.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password,
        }),
      });

      const responseText = await response.text();

      let data;

      try {
        data = JSON.parse(responseText);
      } catch {
        console.error("Invalid server response:", responseText);

        throw new Error(
          `Server returned an invalid response. Status: ${response.status}`
        );
      }

      if (!response.ok) {
        throw new Error(data.message || "Registration failed.");
      }

      toast.success("Account created successfully!");

      router.replace("/login");
    } catch (error) {
      console.error("Signup error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fafafa] px-4 py-12">
      <div className="w-full max-w-[440px] rounded-2xl bg-white px-8 py-10 shadow-[0_4px_24px_rgba(0,0,0,0.06)]">

        <h1 className="mb-8 text-center text-[32px] font-medium tracking-tight text-black">
          Create Account
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Full Name */}
          <div className="relative">
            <label
              htmlFor="name"
              className="absolute -top-2.5 left-3 bg-white px-1.5 text-sm font-medium text-black"
            >
              Full Name:
            </label>

            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              minLength={2}
              maxLength={50}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full rounded-md border border-black bg-white px-4 py-3.5 text-sm text-black outline-none placeholder:text-zinc-400 focus:ring-1 focus:ring-black"
            />
          </div>

          {/* Email */}
          <div className="relative">
            <label
              htmlFor="email"
              className="absolute -top-2.5 left-3 bg-white px-1.5 text-sm font-medium text-black"
            >
              Email:
            </label>

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-md border border-black bg-white px-4 py-3.5 text-sm text-black outline-none placeholder:text-zinc-400 focus:ring-1 focus:ring-black"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label
              htmlFor="password"
              className="absolute -top-2.5 left-3 bg-white px-1.5 text-sm font-medium text-black"
            >
              Password:
            </label>

            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              maxLength={72}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              className="w-full rounded-md border border-black bg-white px-4 py-3.5 text-sm text-black outline-none placeholder:text-zinc-400 focus:ring-1 focus:ring-black"
            />
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <label
              htmlFor="confirmPassword"
              className="absolute -top-2.5 left-3 bg-white px-1.5 text-sm font-medium text-black"
            >
              Confirm Password:
            </label>

            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter your password"
              className="w-full rounded-md border border-black bg-white px-4 py-3.5 text-sm text-black outline-none placeholder:text-zinc-400 focus:ring-1 focus:ring-black"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full cursor-pointer rounded-lg bg-black py-3.5 text-sm font-medium text-white transition hover:bg-zinc-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Creating account..." : "Create Account"}
          </button>

        </form>

        <p className="mt-8 text-center text-sm text-black">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-blue-600 hover:underline"
          >
            Login
          </Link>
        </p>

      </div>
    </main>
  );
}
