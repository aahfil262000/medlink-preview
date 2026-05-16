"use client";

import { type FormEvent, useState } from "react";
import { X } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";

const COUNTRY_OPTIONS = [
  { value: "kuwait", label: "Kuwait" },
  { value: "saudi", label: "Saudi Arabia" },
  { value: "uae", label: "United Arab Emirates" },
  { value: "qatar", label: "Qatar" },
  { value: "bahrain", label: "Bahrain" },
  { value: "oman", label: "Oman" },
  { value: "other", label: "Other" },
] as const;

const EXPERIENCE_OPTIONS = [
  { value: "<2", label: "Less than 2 years" },
  { value: "2_5", label: "2 – 5 years" },
  { value: "5_10", label: "5 – 10 years" },
  { value: "10+", label: "10+ years" },
] as const;

const MOH_OPTIONS = [
  { value: "licensed_kuwait", label: "Licensed in Kuwait" },
  { value: "licensed_saudi", label: "Licensed in Saudi Arabia" },
  { value: "licensed_uae", label: "Licensed in UAE" },
  { value: "licensed_qatar", label: "Licensed in Qatar" },
  { value: "licensed_bahrain", label: "Licensed in Bahrain" },
  { value: "licensed_oman", label: "Licensed in Oman" },
  { value: "eligible", label: "Eligible (not yet processed)" },
  { value: "not_yet", label: "Not yet eligible" },
] as const;

interface Props {
  open: boolean;
  onClose: () => void;
}

type Status = "idle" | "submitting" | "success" | "error";

export default function DoctorModal({ open, onClose }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage(null);

    const formData = new FormData(e.currentTarget);

    // CV upload to Supabase Storage happens here in Phase 3. For now we drop it
    // and submit the rest so the rest of the funnel can be exercised in dev.
    formData.delete("cv");

    const payload: Record<string, unknown> = {};
    formData.forEach((value, key) => {
      payload[key] = value === "" ? null : value;
    });
    payload.cv_url = null;

    try {
      const res = await fetch("/api/doctor-submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => null);
        throw new Error(json?.error ?? `Submission failed (${res.status})`);
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Unexpected error",
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-stretch justify-center sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
      />

      <div className="relative z-10 flex w-full max-w-2xl flex-col bg-bone shadow-2xl sm:max-h-[90vh] sm:rounded-sm">
        <div className="flex items-center justify-between border-b border-ink/10 px-8 py-5">
          <div>
            <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
              For doctors
            </p>
            <h2 className="mt-2 font-display text-2xl tracking-tight">
              Share your <span className="italic-gold">profile</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-taupe transition-colors hover:bg-ink/[0.04] hover:text-ink"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-8 py-6">
          {status === "success" ? (
            <div className="flex flex-col gap-4 py-12">
              <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
                Received
              </p>
              <h3 className="font-display text-3xl leading-tight tracking-tight">
                Thank you. <span className="italic-gold">We'll be in touch.</span>
              </h3>
              <p className="max-w-md text-sm leading-relaxed text-ink-soft">
                A real person reviews every submission. Expect an email or
                WhatsApp from us within 48 hours.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-4 inline-flex w-fit items-center gap-3 bg-ink px-6 py-3 text-[11px] tracking-[0.25em] uppercase text-bone transition-colors duration-200 hover:bg-ink-soft"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Input
                  label="Full name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={100}
                />
                <Input
                  label="Email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />
                <Input
                  label="Phone (WhatsApp)"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  placeholder="+965 …"
                />
                <Select
                  label="Country you'd like to work in"
                  name="country"
                  required
                  defaultValue=""
                  placeholder="Select a country"
                  options={[...COUNTRY_OPTIONS]}
                />
                <Input
                  label="Specialty"
                  name="specialty"
                  type="text"
                  required
                  minLength={2}
                  placeholder="e.g. Dermatology"
                />
                <Select
                  label="Experience"
                  name="experience"
                  required
                  defaultValue=""
                  placeholder="Select years"
                  options={[...EXPERIENCE_OPTIONS]}
                />
                <Select
                  label="MOH / licensing"
                  name="moh_status"
                  required
                  defaultValue=""
                  placeholder="Select status"
                  options={[...MOH_OPTIONS]}
                  className="sm:col-span-2"
                />
                <Input
                  label="Languages"
                  name="languages"
                  type="text"
                  required
                  placeholder="e.g. English, Arabic"
                />
                <Input
                  label="Preferred locations"
                  name="preferred_locations"
                  type="text"
                  placeholder="Optional — cities, regions"
                />
              </div>

              <Textarea
                label="Anything we should know?"
                name="notes"
                maxLength={2000}
                placeholder="Optional. Timeline, salary range, current employer constraints, etc."
              />

              <div className="flex flex-col gap-2">
                <label className="text-[11px] tracking-[0.25em] uppercase text-taupe">
                  CV (optional)
                </label>
                <input
                  type="file"
                  name="cv"
                  accept=".pdf,.doc,.docx"
                  className="block w-full text-sm text-ink-soft file:mr-4 file:border file:border-ink/15 file:bg-bone-deep/40 file:px-4 file:py-2 file:text-[11px] file:tracking-[0.2em] file:uppercase file:text-ink hover:file:bg-bone-deep/70"
                />
                <span className="text-[11px] text-taupe/80">
                  PDF, DOC, or DOCX · 5 MB max
                </span>
              </div>

              {status === "error" ? (
                <p className="text-sm text-red-700">
                  {errorMessage ??
                    "Something went wrong. Please try again or email us."}
                </p>
              ) : null}

              <p className="text-[11px] leading-relaxed text-taupe">
                Held in strict confidence. We never share your name with a
                hospital without your explicit consent.
              </p>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-3 text-[11px] tracking-[0.25em] uppercase text-taupe transition-colors hover:text-ink"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center gap-3 bg-ink px-7 py-3 text-[11px] tracking-[0.25em] uppercase text-bone transition-colors duration-200 hover:bg-ink-soft disabled:opacity-60"
                >
                  {status === "submitting" ? "Sending…" : "Send profile"}
                  <span aria-hidden className="text-gold">
                    →
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
