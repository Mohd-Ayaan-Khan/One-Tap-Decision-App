"use client";

import Link from "next/link";
import { Plus, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Decision, clearDecisions, deleteDecision, getDecisions, getSession } from "@/lib/local-decisions";

export default function DashboardPage() {
  const [decisions, setDecisions] = useState<Decision[]>([]);

  useEffect(() => {
    if (!getSession()) window.location.href = "/login";
    setDecisions(getDecisions());
  }, []);

  const average = useMemo(() => {
    if (!decisions.length) return 0;
    return Math.round(decisions.reduce((sum, item) => sum + item.confidence, 0) / decisions.length);
  }, [decisions]);

  const pending = decisions.filter((decision) => decision.reviewDate && new Date(decision.reviewDate) >= new Date()).length;

  return (
    <AppShell>
      <section className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-coral">Dashboard</p>
            <h1 className="mt-2 text-4xl font-black sm:text-5xl">Your decision memory</h1>
          </div>
          <Link href="/decisions/new" className="inline-flex items-center justify-center gap-2 rounded-full bg-jade px-5 py-3 font-bold text-white shadow-lift">
            <Plus size={18} /> New decision
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            ["Total decisions", decisions.length],
            ["Pending reviews", pending],
            ["Average confidence", `${average}/10`]
          ].map(([label, value]) => (
            <div key={label} className="rounded-[1.5rem] border border-ink/10 bg-white/75 p-5 shadow-soft dark:border-paper/15 dark:bg-white/10">
              <p className="text-sm text-ink/60 dark:text-paper/65">{label}</p>
              <p className="mt-3 text-4xl font-black">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-[1.75rem] border border-ink/10 bg-white/75 p-5 shadow-soft dark:border-paper/15 dark:bg-white/10">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-black">Recent outcomes</h2>
            {decisions.length ? (
              <button
                type="button"
                onClick={() => {
                  clearDecisions();
                  setDecisions([]);
                }}
                className="text-sm font-bold text-coral"
              >
                Clear all
              </button>
            ) : null}
          </div>
          <div className="mt-5 grid gap-3">
            {decisions.length ? (
              decisions.map((decision) => (
                <article key={decision.id} className="grid gap-4 rounded-2xl border border-ink/10 bg-paper/80 p-4 dark:border-paper/15 dark:bg-ink/55 sm:grid-cols-[1fr_auto] sm:items-center">
                  <Link href={`/decisions/${decision.id}`}>
                    <p className="font-black">{decision.question}</p>
                    <p className="mt-1 text-sm text-ink/60 dark:text-paper/65">{decision.outcome} · Score {decision.score}</p>
                  </Link>
                  <button
                    type="button"
                    aria-label="Delete decision"
                    onClick={() => {
                      deleteDecision(decision.id);
                      setDecisions(getDecisions());
                    }}
                    className="grid size-10 place-items-center rounded-full border border-ink/15 text-coral dark:border-paper/15"
                  >
                    <Trash2 size={17} />
                  </button>
                </article>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-ink/25 p-8 text-center dark:border-paper/30">
                <p className="font-bold">No decisions yet.</p>
                <p className="mt-1 text-sm text-ink/60 dark:text-paper/65">Create one to get your first outcome score.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </AppShell>
  );
}
