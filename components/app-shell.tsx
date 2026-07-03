"use client";

import Link from "next/link";
import { LogOut, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { getSession, logout } from "@/lib/local-decisions";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);
  const session = getSession();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <main className="min-h-screen px-4 py-5 text-ink dark:text-paper sm:px-6 lg:px-8">
      <header className="mx-auto mb-8 flex max-w-6xl items-center justify-between gap-3">
        <Link href="/dashboard" className="text-lg font-black tracking-[0.16em] text-jade dark:text-paper">
          ONE TAP
        </Link>
        <div className="flex items-center gap-2">
          {session ? <span className="hidden text-sm text-ink/70 dark:text-paper/70 sm:inline">{session.name}</span> : null}
          <button
            type="button"
            aria-label="Toggle color mode"
            onClick={() => setDark((value) => !value)}
            className="grid size-10 place-items-center rounded-full border border-ink/15 bg-white/75 shadow-soft transition hover:-translate-y-0.5 dark:border-paper/20 dark:bg-white/10"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          {session ? (
            <button
              type="button"
              aria-label="Log out"
              onClick={() => {
                logout();
                window.location.href = "/";
              }}
              className="grid size-10 place-items-center rounded-full border border-ink/15 bg-white/75 shadow-soft transition hover:-translate-y-0.5 dark:border-paper/20 dark:bg-white/10"
            >
              <LogOut size={18} />
            </button>
          ) : null}
        </div>
      </header>
      {children}
    </main>
  );
}
