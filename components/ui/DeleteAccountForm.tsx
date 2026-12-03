"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CONTACT_EMAIL } from "@/lib/contact";

// The same server the app talks to. Set NEXT_PUBLIC_API_URL to point elsewhere.
const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://dawa-lens.vercel.app";

type Status = "idle" | "working" | "done";

class ApiError extends Error {}

async function call(path: string, init: RequestInit) {
  const res = await fetch(`${API_URL}${path}`, init);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(data.error || "Something went wrong. Please try again.");
  return data;
}

/**
 * Signs in to prove the account is theirs, then deletes it. The password and
 * the session token stay in memory for these two requests and are never saved.
 */
async function deleteAccount(email: string, password: string) {
  const { token } = await call("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  await call("/api/auth/me", {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
}

const field =
  "mt-2 w-full rounded-lg border border-[color:var(--color-bone-deep)] bg-white px-4 py-3 text-[16px] text-[color:var(--color-ink)] focus:border-[color:var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-primary)]/20";

export function DeleteAccountForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const card = useRef<HTMLDivElement>(null);

  // The card shrinks once the form is gone, so bring the confirmation into view.
  useEffect(() => {
    if (status === "done") card.current?.scrollIntoView({ block: "center" });
  }, [status]);

  const ready = email.trim() !== "" && password !== "" && agreed && status !== "working";

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!ready) return;
    setStatus("working");
    setError("");
    try {
      await deleteAccount(email.trim(), password);
      setEmail("");
      setPassword("");
      setStatus("done");
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "We could not reach the server. Check your connection and try again.",
      );
      setStatus("idle");
    }
  }

  return (
    <div id="delete-form" ref={card} className="scroll-mt-8 rounded-xl border-2 border-[color:var(--color-danger)]/25 bg-white p-6 md:p-7">
      {status === "done" ? (
        <div role="status">
          <h2 className="text-[22px] text-[color:var(--color-ink)]" style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>
            Your account has been deleted
          </h2>
          <p className="mt-3">
            Your account and the records saved with it have been removed. If DawaLens is still on your phone, you will
            be asked to sign in again. You can remove the app whenever you like.
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit}>
          <h2 className="text-[22px] text-[color:var(--color-ink)]" style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>
            Delete my account now
          </h2>
          <p className="mt-2">Enter the email and password you use in the DawaLens app.</p>

          <label className="mt-5 block text-sm font-semibold text-[color:var(--color-ink)]">
            Email
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`${field} font-normal`}
            />
          </label>
          <label className="mt-4 block text-sm font-semibold text-[color:var(--color-ink)]">
            Password
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`${field} font-normal`}
            />
          </label>

          <label className="mt-5 flex items-start gap-3 text-[15px] leading-snug">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-[color:var(--color-danger)]"
            />
            I understand that my account and saved records will be deleted for good.
          </label>

          {error && (
            <p role="alert" className="mt-4 rounded-lg bg-[color:var(--color-danger)]/10 px-4 py-3 text-[15px] text-[color:var(--color-danger)]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={!ready}
            className="mt-6 w-full rounded-full bg-[color:var(--color-danger)] px-6 py-3.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
          >
            {status === "working" ? "Deleting your account" : "Delete my account"}
          </button>

          <p className="mt-4 text-sm">
            Forgotten your password? Write to{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4 text-[color:var(--color-primary)]">
              {CONTACT_EMAIL}
            </a>{" "}
            from the email address on your account.
          </p>
        </form>
      )}
    </div>
  );
}
