import Link from "next/link";
import { notFound } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";
import { updateHospital } from "@/lib/admin/actions";
import StatusBadge from "@/components/admin/StatusBadge";
import type { Hospital, HospitalStatus } from "@/lib/types";

export const dynamic = "force-dynamic";

const STATUS_OPTIONS: HospitalStatus[] = [
  "new",
  "reviewed",
  "active",
  "filled",
  "archived",
];

const COUNTRY_LABEL: Record<string, string> = {
  kuwait: "Kuwait",
  saudi: "Saudi Arabia",
  uae: "UAE",
  qatar: "Qatar",
  bahrain: "Bahrain",
  oman: "Oman",
  other: "Other",
};

const URGENCY_LABEL: Record<string, string> = {
  urgent: "Urgent (within 4 weeks)",
  "1_3_months": "1 – 3 months",
  "3_6_months": "3 – 6 months",
  building_bench: "Building a bench",
};

function fmtDate(iso: string) {
  return new Date(iso).toLocaleString();
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function HospitalDetailPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createServerClient();

  const { data: hospital } = await supabase
    .from("hospitals")
    .select("*")
    .eq("id", id)
    .single<Hospital>();

  if (!hospital) notFound();

  async function saveAction(formData: FormData) {
    "use server";
    await updateHospital(id, {
      status: formData.get("status") as HospitalStatus,
      internal_notes: (formData.get("internal_notes") as string) || null,
    });
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <Link
          href="/admin/hospitals"
          className="text-[11px] tracking-[0.25em] uppercase text-taupe transition-colors hover:text-ink"
        >
          ← All hospitals
        </Link>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
              {hospital.specialty_needed} · {COUNTRY_LABEL[hospital.country] ?? hospital.country}
            </p>
            <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight">
              {hospital.company_name}
            </h1>
            <p className="mt-3 text-sm text-ink-soft">
              Received {fmtDate(hospital.created_at)}
              {hospital.confidential ? " · Confidential" : ""}
            </p>
          </div>
          <StatusBadge status={hospital.status} />
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <section className="lg:col-span-2">
          <div className="border border-ink/10 bg-bone-deep/30 p-6">
            <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
              Brief
            </p>
            <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              <Field label="Contact">
                {hospital.contact_name}
                {hospital.contact_role ? ` · ${hospital.contact_role}` : ""}
              </Field>
              <Field label="Email">
                <a
                  href={`mailto:${hospital.email}`}
                  className="text-ink underline decoration-ink/20 hover:decoration-ink"
                >
                  {hospital.email}
                </a>
              </Field>
              <Field label="Phone">{hospital.phone}</Field>
              <Field label="Country">{COUNTRY_LABEL[hospital.country] ?? hospital.country}</Field>
              <Field label="Specialty needed">{hospital.specialty_needed}</Field>
              <Field label="Urgency">{URGENCY_LABEL[hospital.urgency] ?? hospital.urgency}</Field>
              <Field label="Budget">{hospital.budget || "—"}</Field>
              <Field label="Confidential">
                {hospital.confidential ? "Yes" : "No"}
              </Field>
            </dl>

            <div className="mt-6 border-t border-ink/10 pt-5">
              <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
                Role description
              </p>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-ink-soft">
                {hospital.role_description}
              </p>
            </div>
          </div>
        </section>

        <section className="lg:col-span-1">
          <form action={saveAction} className="flex flex-col gap-5 border border-ink/10 bg-bone-deep/30 p-6">
            <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
              Manage
            </p>

            <label className="flex flex-col gap-2">
              <span className="text-[11px] tracking-[0.25em] uppercase text-taupe">
                Status
              </span>
              <select
                name="status"
                defaultValue={hospital.status}
                className="w-full bg-bone border border-ink/15 px-3 py-2 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s.replace(/_/g, " ")}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-[11px] tracking-[0.25em] uppercase text-taupe">
                Internal notes
              </span>
              <textarea
                name="internal_notes"
                defaultValue={hospital.internal_notes ?? ""}
                rows={6}
                placeholder="Private notes — not shown to the hospital."
                className="w-full bg-bone border border-ink/15 px-3 py-2 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
              />
            </label>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-3 bg-ink px-6 py-3 text-[11px] tracking-[0.25em] uppercase text-bone transition-colors hover:bg-ink-soft"
            >
              Save changes
              <span aria-hidden className="text-gold">→</span>
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <dt className="text-[11px] tracking-[0.2em] uppercase text-taupe">
        {label}
      </dt>
      <dd className="text-sm text-ink">{children}</dd>
    </div>
  );
}
