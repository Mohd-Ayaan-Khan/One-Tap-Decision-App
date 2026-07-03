"use client";

import { useState } from "react";
import Link from "next/link";
import { login } from "@/lib/local-decisions";

export default function LoginPage() {
  const [email, setEmail] = useState("");

  return (
    <main className="grid min-h-screen place-items-center px-5">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          login(email);
          window.location.href = "/dashboard";
        }}
        className="w-full max-w-md rounded-[1.75rem] border border-ink/10 bg-white/80 p-7 shadow-soft"
      >
        <h1 className="text-3xl font-black">Welcome back</h1>
        <p className="mt-2 text-ink/65">Use the email for your local decision space.</p>
        <label className="mt-7 block text-sm font-bold" htmlFor="email">
          Email
        </label>
        <input id="email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded-2xl border border-ink/15 bg-paper px-4 py-3 outline-none focus:ring-2 focus:ring-jade" />
        <button className="mt-6 w-full rounded-full bg-jade px-5 py-3 font-bold text-white shadow-lift">Log in</button>
        <p className="mt-5 text-center text-sm text-ink/65">
          New here? <Link className="font-bold text-jade" href="/signup">Create an account</Link>
        </p>
      </form>
    </main>
  );
}
