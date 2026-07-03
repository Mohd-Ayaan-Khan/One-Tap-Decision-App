"use client";

import { useState } from "react";
import { AppShell } from "@/components/app-shell";
import { saveDecision } from "@/lib/local-decisions";

type SliderControl = {
  label: string;
  value: number;
  setter: (value: number) => void;
};

export default function NewDecisionPage() {
  const [question, setQuestion] = useState("");
  const [category, setCategory] = useState("Life");
  const [context, setContext] = useState("");
  const [confidence, setConfidence] = useState(7);
  const [urgency, setUrgency] = useState(5);
  const [risk, setRisk] = useState(4);
  const [limit, setLimit] = useState("");
  const [reviewDate, setReviewDate] = useState("");

  return (
    <AppShell>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const decision = saveDecision({ question, category, context, confidence, urgency, risk, limit, reviewDate });
          window.location.href = `/decisions/${decision.id}`;
        }}
        className="mx-auto max-w-3xl rounded-[1.75rem] border border-ink/10 bg-white/80 p-6 shadow-soft dark:border-paper/15 dark:bg-white/10 sm:p-8"
      >
        <p className="text-sm font-black uppercase tracking-[0.22em] text-coral">New decision</p>
        <h1 className="mt-2 text-4xl font-black">What needs an answer?</h1>

        <label className="mt-7 block text-sm font-bold" htmlFor="question">Question</label>
        <input id="question" required value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Should I..." className="mt-2 w-full rounded-2xl border border-ink/15 bg-paper px-4 py-3 text-ink outline-none focus:ring-2 focus:ring-jade" />

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-bold" htmlFor="category">Category</label>
            <select id="category" value={category} onChange={(event) => setCategory(event.target.value)} className="mt-2 w-full rounded-2xl border border-ink/15 bg-paper px-4 py-3 text-ink outline-none focus:ring-2 focus:ring-jade">
              {["Life", "Work", "Money", "Cooking", "Health", "Travel"].map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold" htmlFor="review">Review date</label>
            <input id="review" type="date" value={reviewDate} onChange={(event) => setReviewDate(event.target.value)} className="mt-2 w-full rounded-2xl border border-ink/15 bg-paper px-4 py-3 text-ink outline-none focus:ring-2 focus:ring-jade" />
          </div>
        </div>

        <label className="mt-4 block text-sm font-bold" htmlFor="context">Context</label>
        <textarea id="context" value={context} onChange={(event) => setContext(event.target.value)} rows={5} className="mt-2 w-full rounded-2xl border border-ink/15 bg-paper px-4 py-3 text-ink outline-none focus:ring-2 focus:ring-jade" />

        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          {([
            { label: "Confidence", value: confidence, setter: setConfidence },
            { label: "Urgency", value: urgency, setter: setUrgency },
            { label: "Risk", value: risk, setter: setRisk }
          ] satisfies SliderControl[]).map(({ label, value, setter }) => (
            <label key={label} className="rounded-2xl border border-ink/10 bg-paper/70 p-4 text-sm font-bold text-ink">
              {label}: {value}
              <input type="range" min="1" max="10" value={value} onChange={(event) => setter(Number(event.target.value))} className="mt-3 w-full accent-jade" />
            </label>
          ))}
        </div>

        <label className="mt-4 block text-sm font-bold" htmlFor="limit">Limits or constraints</label>
        <input id="limit" value={limit} onChange={(event) => setLimit(event.target.value)} className="mt-2 w-full rounded-2xl border border-ink/15 bg-paper px-4 py-3 text-ink outline-none focus:ring-2 focus:ring-jade" />

        <button className="mt-7 w-full rounded-full bg-jade px-5 py-3 font-bold text-white shadow-lift">Generate outcome</button>
      </form>
    </AppShell>
  );
}
