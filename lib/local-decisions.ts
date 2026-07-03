"use client";

export type Decision = {
  id: string;
  question: string;
  category: string;
  context: string;
  confidence: number;
  urgency: number;
  risk: number;
  limit: string;
  reviewDate: string;
  score: number;
  outcome: string;
  createdAt: string;
};

export type Account = {
  name: string;
  email: string;
};

const ACCOUNTS_KEY = "one-tap-decision-accounts-v1";
const SESSION_KEY = "one-tap-decision-session-v1";
const DECISIONS_KEY = "one-tap-decision-outcomes-v1";

const read = <T,>(key: string, fallback: T): T => {
  if (typeof window === "undefined") return fallback;

  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
};

const write = <T,>(key: string, value: T) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
};

export const getSession = () => read<Account | null>(SESSION_KEY, null);

export const signup = (account: Account) => {
  const accounts = read<Account[]>(ACCOUNTS_KEY, []);
  const next = [...accounts.filter((item) => item.email !== account.email), account];
  write(ACCOUNTS_KEY, next);
  write(SESSION_KEY, account);
};

export const login = (email: string) => {
  const account = read<Account[]>(ACCOUNTS_KEY, []).find((item) => item.email === email) ?? {
    name: email.split("@")[0] || "Decision maker",
    email
  };
  write(SESSION_KEY, account);
  return account;
};

export const logout = () => {
  if (typeof window !== "undefined") window.localStorage.removeItem(SESSION_KEY);
};

export const getDecisions = () => read<Decision[]>(DECISIONS_KEY, []);

export const getDecision = (id: string) => getDecisions().find((decision) => decision.id === id);

export const saveDecision = (input: Omit<Decision, "id" | "score" | "outcome" | "createdAt">) => {
  const score = Math.max(8, Math.min(96, Math.round(input.confidence * 6 + input.urgency * 2.5 - input.risk * 2)));
  const outcome = score >= 72 ? "Proceed" : score >= 54 ? "Proceed carefully" : score >= 38 ? "Wait" : "Do not choose this yet";
  const decision: Decision = {
    ...input,
    id: crypto.randomUUID(),
    score,
    outcome,
    createdAt: new Date().toISOString()
  };

  write(DECISIONS_KEY, [decision, ...getDecisions()]);
  return decision;
};

export const deleteDecision = (id: string) => {
  write(
    DECISIONS_KEY,
    getDecisions().filter((decision) => decision.id !== id)
  );
};

export const clearDecisions = () => write(DECISIONS_KEY, []);
