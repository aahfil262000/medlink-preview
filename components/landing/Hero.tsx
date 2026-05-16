"use client";

import { useLandingModals } from "./LandingShell";

export default function Hero() {
  const { open } = useLandingModals();

  return (
    <section className="relative z-10 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-36 sm:pb-32 sm:pt-44">
        <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
          Medical recruitment · GCC
        </p>

        <h1 className="mt-8 max-w-4xl font-display text-5xl leading-[1.05] tracking-tight sm:text-7xl lg:text-[5.5rem]">
          A quiet bridge between <span className="italic-gold">Gulf doctors</span> and
          the hospitals hiring them.
        </h1>

        <p className="mt-8 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
          Confidential by default. Human-reviewed within 48 hours. Free during
          launch — no algorithm, no public CV, no recruiter spam.
        </p>

        <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => open("doctor")}
            className="inline-flex items-center gap-3 bg-ink px-7 py-4 text-[11px] tracking-[0.25em] uppercase text-bone transition-colors duration-200 hover:bg-ink-soft"
          >
            I'm a doctor
            <span aria-hidden className="text-gold">
              →
            </span>
          </button>
          <button
            type="button"
            onClick={() => open("hospital")}
            className="inline-flex items-center gap-3 border border-ink/30 px-7 py-4 text-[11px] tracking-[0.25em] uppercase text-ink transition-colors duration-200 hover:border-ink hover:bg-ink/[0.03]"
          >
            We're hiring
            <span aria-hidden className="text-gold">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
