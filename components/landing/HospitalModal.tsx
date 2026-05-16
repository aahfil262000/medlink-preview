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
] as const;

const URGENCY_OPTIONS = [
  { value: "urgent", label: "Urgent (within 4 weeks)" },
  { value: "1_3_months", label: "1 – 3 months" },
  { value: "3_6_months", label: "3 – 6 months" },
  { value: "building_bench", label: "Building a bench" },
] as const;

interface Props {
  open: boolean;
  onClose: () => void;
}

type Status = "idle" | "submitting" | "success" | "error";

export default function HospitalModal({ open, onClose }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage(null);

    const formData = new FormData(e.currentTarget);
    const payload: Record<string, unknown> = {};
    formData.forEach((value, key) => {
      if (key === "confidential") {
        payload[key] = value === "on" || value === "true";
        return;
      }
      payload[key] = value === "" ? null : value;
    });
    if (!("confidential" in payload)) payload.confidential = false;

    try {
      const res = await fetch("/api/hospital-submit", {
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
              For hospitals & clinics
            </p>
            <h2 className="mt-2 font-display text-2xl tracking-tight">
              Brief us on a <span className="italic-gold">role</span>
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
                We'll review your brief within 48 hours and reply with next
                steps — usually a short call before we begin shortlisting.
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
                  label="Your name"
                  name="contact_name"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={100}
                />
                <Input
                  label="Your role"
                  name="contact_role"
                  type="text"
                  placeholder="Optional — e.g. CMO, HR Director"
                />
                <Input
                  label="Hospital or clinic name"
                  name="company_name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={200}
                  className="sm:col-span-2"
                />
                <Input
                  label="Work email"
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
                  label="Country"
                  name="country"
                  required
                  defaultValue=""
                  placeholder="Select a country"
                  options={[...COUNTRY_OPTIONS]}
                />
                <Input
                  label="Specialty needed"
                  name="specialty_needed"
                  type="text"
                  required
                  minLength={2}
                  placeholder="e.g. Pediatrics"
                />
                <Select
                  label="Urgency"
                  name="urgency"
                  required
                  defaultValue=""
                  placeholder="Select urgency"
                  options={[...URGENCY_OPTIONS]}
                  className="sm:col-span-2"
                />
                <Input
                  label="Budget"
                  name="budget"
                  type="text"
                  placeholder="Optional — monthly KWD / AED / SAR range"
                  className="sm:col-span-2"
                />
              </div>

              <Textarea
                label="Role description"
                name="role_description"
                required
                minLength={10}
                maxLength={3000}
                placeholder="What does this role do, day-to-day? What does a great candidate look like?"
              />

              <label className="flex cursor-pointer items-start gap-3 border border-ink/10 bg-bone-deep/30 px-4 py-3">
                <input
                  type="checkbox"
                  name="confidential"
                  className="mt-1 h-4 w-4 accent-ink"
                />
                <span className="flex-1 text-sm leading-relaxed text-ink-soft">
                  Keep this search confidential. Don't show our name on the
                  public roles list — only the role and city.
                </span>
              </label>

              {status === "error" ? (
                <p className="text-sm text-red-700">
                  {errorMessage ??
                    "Something went wrong. Please try again or email us."}
                </p>
              ) : null}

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
                  {status === "submitting" ? "Sending…" : "Send brief"}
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
