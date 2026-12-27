"use client";

import Link from "next/link";
import { useState } from "react";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Wire this to your signup API / Server Action
    console.log({ name, email, password });
  }

  function handleGoogleSignUp() {
    // Wire this to your Google OAuth / NextAuth / Firebase handler
    console.log("Google sign-up clicked");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fafafa] px-4 py-12">
      <div className="w-full max-w-[440px] rounded-2xl bg-white px-8 py-10 shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
        <h1 className="mb-8 text-center text-[32px] font-medium tracking-tight text-black">
          Register
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Full Name field */}
          <div className="relative">
            <label
              htmlFor="name"
              className="absolute -top-2.5 left-3 bg-white px-1.5 text-sm font-medium text-black"
            >
              Name:
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full rounded-md border border-black bg-white px-4 py-3.5 text-sm text-black outline-none placeholder:text-zinc-400 focus:ring-1 focus:ring-black"
            />
          </div>

          {/* Email field */}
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

          {/* Password field */}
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              className="w-full rounded-md border border-black bg-white px-4 py-3.5 text-sm text-black outline-none placeholder:text-zinc-400 focus:ring-1 focus:ring-black"
            />
          </div>

          {/* Confirm Password field */}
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

          {error && (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          )}

          {/* Submit button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-black py-3.5 text-sm font-medium text-white transition hover:bg-zinc-800 active:scale-[0.99] cursor-pointer"
          >
            Create Account
          </button>
        </form>

        {/* Divider */}
        <p className="my-6 text-center text-sm text-zinc-500">or</p>

        {/* Google Sign-Up button */}
        <button
          type="button"
          onClick={handleGoogleSignUp}
          className="flex w-full items-center justify-center gap-3 rounded-lg border border-zinc-200 cursor-pointer bg-white py-3 text-sm font-medium text-black transition hover:bg-zinc-50 active:scale-[0.99]"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
            />
          </svg>
          Sign up with Google
        </button>

        {/* Login link */}
        <p className="mt-8 text-center text-sm text-black">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-600 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}