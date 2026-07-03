import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden px-5 py-6 text-ink">
      <section className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-black uppercase tracking-[0.26em] text-jade">One Tap Decision</p>
          <h1 className="text-5xl font-black leading-[0.94] sm:text-7xl">
            Make the choice. Remember why.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-ink/75">
            A local-first decision journal for moments that deserve a clear answer, a confidence score, and a place to review what happened later.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/signup" className="inline-flex items-center gap-2 rounded-full bg-jade px-6 py-3 font-bold text-white shadow-lift transition hover:-translate-y-0.5">
              Start deciding <ArrowRight size={18} />
            </Link>
            <Link href="/login" className="inline-flex items-center rounded-full border border-ink/15 bg-white/80 px-6 py-3 font-bold">
              Log in
            </Link>
          </div>
        </div>

        <div className="relative rounded-[2rem] border border-ink/10 bg-white/70 p-5 shadow-soft backdrop-blur">
          <div className="rounded-[1.5rem] bg-ink p-5 text-paper">
            <p className="text-sm uppercase tracking-[0.22em] text-paper/55">Today</p>
            <h2 className="mt-12 text-3xl font-black">Should I take the new role?</h2>
            <div className="mt-8 grid gap-3">
              {["Confidence is high", "Risk is visible", "Review on Friday"].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
                  <CheckCircle2 className="text-gold" size={22} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl bg-jade p-5">
              <p className="text-sm text-white/70">Outcome</p>
              <p className="text-3xl font-black text-white">Proceed carefully</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
