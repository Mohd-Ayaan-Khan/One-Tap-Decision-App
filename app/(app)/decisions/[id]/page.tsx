"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Decision, getDecision } from "@/lib/local-decisions";

export default function DecisionResultPage({ params }: { params: { id: string } }) {
  const [decision, setDecision] = useState<Decision | null | undefined>(undefined);

  useEffect(() => {
    setDecision(getDecision(params.id) ?? null);
  }, [params.id]);

  return (
    <AppShell>
      <section className="mx-auto max-w-3xl rounded-[1.75rem] border border-ink/10 bg-white/80 p-6 shadow-soft dark:border-paper/15 dark:bg-white/10 sm:p-8">
        {decision === undefined ? null : decision ? (
          <>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-coral">{decision.category}</p>
            <h1 className="mt-2 text-4xl font-black">{decision.question}</h1>
            <div className="mt-7 rounded-[1.5rem] bg-ink p-6 text-paper">
              <p className="text-sm text-paper/60">Outcome</p>
              <p className="mt-2 text-4xl font-black">{decision.outcome}</p>
              <p className="mt-4 text-paper/70">Score {decision.score}/100 based on confidence, urgency, and risk.</p>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                ["Confidence", decision.confidence],
                ["Urgency", decision.urgency],
                ["Risk", decision.risk]
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-paper/80 p-4 text-ink">
                  <p className="text-sm text-ink/60">{label}</p>
                  <p className="mt-2 text-3xl font-black">{value}/10</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-ink/10 p-5 dark:border-paper/15">
              <h2 className="text-xl font-black">Reasoning</h2>
              <p className="mt-2 text-ink/70 dark:text-paper/70">
                {decision.context || "No additional context was added."} {decision.limit ? `Constraint noted: ${decision.limit}.` : ""}
              </p>
              <p className="mt-4 text-ink/70 dark:text-paper/70">
                Next step: make the smallest reversible move, then review the result{decision.reviewDate ? ` on ${decision.reviewDate}` : " when you have new evidence"}.
              </p>
            </div>
          </>
        ) : (
          <div className="text-center">
            <h1 className="text-3xl font-black">Decision not found</h1>
            <p className="mt-2 text-ink/65 dark:text-paper/65">This browser does not have that saved outcome.</p>
          </div>
        )}
        <Link href="/dashboard" className="mt-7 inline-flex rounded-full border border-ink/15 px-5 py-3 font-bold dark:border-paper/20">
          Back to dashboard
        </Link>
      </section>
    </AppShell>
  );
}
