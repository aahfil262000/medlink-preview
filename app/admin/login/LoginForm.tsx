"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { createBrowserClient } from "@/lib/supabase/client";

type Status = "idle" | "sending" | "sent" | "error";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const search = useSearchParams();
  const reason = search.get("reason");
  const callbackError = search.get("error");
  const redirectTo = search.get("redirect") ?? "/admin";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage(null);

    try {
      const supabase = createBrowserClient();
      const origin = window.location.origin;
      const next = encodeURIComponent(redirectTo);
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${origin}/auth/callback?next=${next}`,
        },
      });
      if (error) throw error;
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Failed to send magic link",
      );
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-bone px-6">
      <div className="w-full max-w-md">
        <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
          Medlink GCC · Admin
        </p>
        <h1 className="mt-4 font-display text-5xl leading-tight tracking-tight">
          Sign <span className="italic-gold">in.</span>
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-soft">
          Enter your email and we'll send a magic link. No password.
        </p>

        {reason === "unconfigured" ? (
          <p className="mt-6 border-l-2 border-gold bg-bone-deep/40 px-4 py-3 text-sm text-ink-soft">
            Supabase isn't configured yet. Fill in <code>.env.local</code> and
            restart the dev server before signing in.
          </p>
        ) : null}

        {callbackError ? (
          <p className="mt-6 border-l-2 border-red-700 bg-red-50 px-4 py-3 text-sm text-red-800">
            Magic-link error: <code>{callbackError}</code>. Request a new link.
          </p>
        ) : null}

        {status === "sent" ? (
          <div className="mt-10 border border-ink/10 bg-bone-deep/30 p-6">
            <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
              Check your inbox
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              A sign-in link is on its way to <strong>{email}</strong>. Open it
              on this device to continue.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 flex flex-col gap-4"
          >
            <label className="flex flex-col gap-2">
              <span className="text-[11px] tracking-[0.25em] uppercase text-taupe">
                Email
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
                placeholder="you@yourdomain.com"
                className="w-full bg-bone-deep/40 border border-ink/15 px-4 py-3 text-ink placeholder:text-taupe/60 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors duration-200"
              />
            </label>

            {status === "error" ? (
              <p className="text-sm text-red-700">{errorMessage}</p>
            ) : null}

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-2 inline-flex items-center justify-center gap-3 bg-ink px-6 py-4 text-[11px] tracking-[0.25em] uppercase text-bone transition-colors duration-200 hover:bg-ink-soft disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Send magic link"}
              <span aria-hidden className="text-gold">
                →
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
