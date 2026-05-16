import Link from "next/link";
import { createServerClient } from "@/lib/supabase/server";
import StatusBadge from "@/components/admin/StatusBadge";
import type { Doctor, Role } from "@/lib/types";

export const dynamic = "force-dynamic";

interface MatchRow {
  doctor: Doctor;
  role: Pick<Role, "id" | "title" | "city" | "country"> | null;
}

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default async function MatchesPage() {
  const supabase = await createServerClient();
  const { data: doctors, error } = await supabase
    .from("doctors")
    .select("*, role:roles!doctors_matched_role_id_fkey(id, title, city, country)")
    .not("matched_role_id", "is", null)
    .order("updated_at", { ascending: false });
  if (error) throw new Error(error.message);

  const rows: MatchRow[] = (doctors ?? []).map((d) => {
    const { role, ...doctor } = d as Doctor & {
      role: MatchRow["role"];
    };
    return { doctor: doctor as Doctor, role };
  });

  return (
    <div className="flex flex-col gap-8">
      <div>
        <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
          Matches
        </p>
        <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight">
          Doctors linked to roles
        </h1>
        <p className="mt-3 max-w-xl text-sm text-ink-soft">
          Once you set a doctor's <em>matched role</em>, they appear here.
          Move their status to <em>placed</em> when the placement is confirmed.
        </p>
      </div>

      {rows.length === 0 ? (
        <div className="border border-dashed border-ink/15 bg-bone-deep/20 px-6 py-16 text-center">
          <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
            No matches yet
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-4">
          {rows.map(({ doctor, role }) => (
            <li
              key={doctor.id}
              className="grid gap-5 border border-ink/10 bg-bone p-6 sm:grid-cols-[1fr_auto_1fr_auto] sm:items-center"
            >
              <Link
                href={`/admin/doctors/${doctor.id}`}
                className="flex flex-col gap-1 hover:text-gold-deep"
              >
                <p className="text-[11px] tracking-[0.2em] uppercase text-taupe">
                  Doctor · {doctor.specialty}
                </p>
                <p className="font-display text-2xl leading-tight tracking-tight">
                  {doctor.name}
                </p>
                <p className="text-[11px] tracking-[0.15em] uppercase text-taupe">
                  Updated {fmtDate(doctor.updated_at)}
                </p>
              </Link>

              <span aria-hidden className="hidden text-2xl text-gold sm:inline">
                ⟷
              </span>

              {role ? (
                <Link
                  href={`/admin/roles/${role.id}`}
                  className="flex flex-col gap-1 hover:text-gold-deep"
                >
                  <p className="text-[11px] tracking-[0.2em] uppercase text-taupe">
                    Role · {role.city}, {role.country}
                  </p>
                  <p className="font-display text-2xl leading-tight tracking-tight">
                    {role.title}
                  </p>
                </Link>
              ) : (
                <p className="text-sm text-taupe">
                  Role no longer exists — clear the match from the doctor.
                </p>
              )}

              <StatusBadge status={doctor.status} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
