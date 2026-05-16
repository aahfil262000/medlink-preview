"use client";

import { useLandingModals } from "./LandingShell";

export default function TwoPaths() {
  const { open } = useLandingModals();

  return (
    <section className="relative z-10 border-t border-ink/10 bg-bone">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <div className="grid gap-12 sm:grid-cols-2">
          <div className="flex flex-col gap-6 border border-ink/10 bg-bone-deep/30 p-10 sm:p-12">
            <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
              For doctors
            </p>
            <h3 className="font-display text-4xl leading-tight tracking-tight">
              Practice <span className="italic-gold">where you choose.</span>
            </h3>
            <p className="text-sm leading-relaxed text-ink-soft">
              Share your background once. We hold it confidentially and only
              introduce you to roles that fit your specialty, license, and
              location preference.
            </p>
            <button
              type="button"
              onClick={() => open("doctor")}
              className="mt-2 inline-flex w-fit items-center gap-3 bg-ink px-6 py-3 text-[11px] tracking-[0.25em] uppercase text-bone transition-colors duration-200 hover:bg-ink-soft"
            >
              Share your profile
              <span aria-hidden className="text-gold">
                →
              </span>
            </button>
          </div>

          <div className="flex flex-col gap-6 border border-ink/10 bg-bone-deep/30 p-10 sm:p-12">
            <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
              For hospitals & clinics
            </p>
            <h3 className="font-display text-4xl leading-tight tracking-tight">
              Hire <span className="italic-gold">without a public search.</span>
            </h3>
            <p className="text-sm leading-relaxed text-ink-soft">
              Tell us the role in confidence. We bring you a small, hand-picked
              shortlist within days — not a flood of CVs from an open posting.
            </p>
            <button
              type="button"
              onClick={() => open("hospital")}
              className="mt-2 inline-flex w-fit items-center gap-3 bg-ink px-6 py-3 text-[11px] tracking-[0.25em] uppercase text-bone transition-colors duration-200 hover:bg-ink-soft"
            >
              Brief us on a role
              <span aria-hidden className="text-gold">
                →
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
