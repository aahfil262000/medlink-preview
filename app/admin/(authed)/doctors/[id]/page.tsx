import Link from "next/link";
import { notFound } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { updateDoctor } from "@/lib/admin/actions";
import StatusBadge from "@/components/admin/StatusBadge";
import type {
  Doctor,
  DoctorStatus,
  Role,
} from "@/lib/types";

export const dynamic = "force-dynamic";

const STATUS_OPTIONS: DoctorStatus[] = [
  "new",
  "reviewed",
  "matched",
  "placed",
  "not_a_fit",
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

function fmtDate(iso: string) {
  return new Date(iso).toLocaleString();
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function DoctorDetailPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createServerClient();

  const { data: doctor } = await supabase
    .from("doctors")
    .select("*")
    .eq("id", id)
    .single<Doctor>();

  if (!doctor) notFound();

  const { data: rolesData } = await supabase
    .from("roles")
    .select("id, title, city")
    .order("display_order");
  const roles = (rolesData as Pick<Role, "id" | "title" | "city">[]) ?? [];

  let cvSignedUrl: string | null = null;
  if (doctor.cv_url) {
    const admin = createAdminClient();
    const { data: signed } = await admin.storage
      .from("cvs")
      .createSignedUrl(doctor.cv_url, 60 * 60);
    cvSignedUrl = signed?.signedUrl ?? null;
  }

  async function saveAction(formData: FormData) {
    "use server";
    await updateDoctor(id, {
      status: formData.get("status") as DoctorStatus,
      internal_notes: (formData.get("internal_notes") as string) || null,
      matched_role_id:
        (formData.get("matched_role_id") as string) === "" ? null : (formData.get("matched_role_id") as string),
    });
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <Link
          href="/admin/doctors"
          className="text-[11px] tracking-[0.25em] uppercase text-taupe transition-colors hover:text-ink"
        >
          ← All doctors
        </Link>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
              {doctor.specialty}
            </p>
            <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight">
              {doctor.name}
            </h1>
            <p className="mt-3 text-sm text-ink-soft">
              Received {fmtDate(doctor.created_at)}
            </p>
          </div>
          <StatusBadge status={doctor.status} />
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <section className="lg:col-span-2">
          <div className="border border-ink/10 bg-bone-deep/30 p-6">
            <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
              Profile
            </p>
            <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              <Field label="Email">
                <a
                  href={`mailto:${doctor.email}`}
                  className="text-ink underline decoration-ink/20 hover:decoration-ink"
                >
                  {doctor.email}
                </a>
              </Field>
              <Field label="Phone (WhatsApp)">{doctor.phone}</Field>
              <Field label="Country">{COUNTRY_LABEL[doctor.country] ?? doctor.country}</Field>
              <Field label="Specialty">{doctor.specialty}</Field>
              <Field label="Experience">{doctor.experience}</Field>
              <Field label="MOH / licensing">
                <span className="capitalize">
                  {doctor.moh_status.replace(/_/g, " ")}
                </span>
              </Field>
              <Field label="Languages">{doctor.languages}</Field>
              <Field label="Preferred locations">
                {doctor.preferred_locations || "—"}
              </Field>
            </dl>

            {doctor.notes ? (
              <div className="mt-6 border-t border-ink/10 pt-5">
                <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
                  Notes from doctor
                </p>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-ink-soft">
                  {doctor.notes}
                </p>
              </div>
            ) : null}

            {cvSignedUrl ? (
              <div className="mt-6 border-t border-ink/10 pt-5">
                <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
                  CV
                </p>
                <a
                  href={cvSignedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 border border-ink/15 px-4 py-2 text-[11px] tracking-[0.25em] uppercase text-ink transition-colors hover:border-ink hover:bg-ink/[0.03]"
                >
                  Download CV →
                </a>
              </div>
            ) : null}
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
                defaultValue={doctor.status}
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
                Match to role
              </span>
              <select
                name="matched_role_id"
                defaultValue={doctor.matched_role_id ?? ""}
                className="w-full bg-bone border border-ink/15 px-3 py-2 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
              >
                <option value="">— No match —</option>
                {roles.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.title} — {r.city}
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
                defaultValue={doctor.internal_notes ?? ""}
                rows={6}
                placeholder="Private — not shown to the doctor."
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
