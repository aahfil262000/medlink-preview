import Link from "next/link";
import { createServerClient } from "@/lib/supabase/server";
import DataTable, { type Column } from "@/components/admin/DataTable";
import StatusBadge from "@/components/admin/StatusBadge";
import type { Doctor, DoctorStatus } from "@/lib/types";

export const dynamic = "force-dynamic";

const FILTERS: Array<{ key: "all" | DoctorStatus; label: string }> = [
  { key: "all", label: "All" },
  { key: "new", label: "New" },
  { key: "reviewed", label: "Reviewed" },
  { key: "matched", label: "Matched" },
  { key: "placed", label: "Placed" },
  { key: "not_a_fit", label: "Not a fit" },
  { key: "archived", label: "Archived" },
];

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

interface PageProps {
  searchParams: Promise<{ status?: string }>;
}

export default async function DoctorsListPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const filter = (params.status ?? "all") as "all" | DoctorStatus;

  const supabase = await createServerClient();
  let query = supabase
    .from("doctors")
    .select("*")
    .order("created_at", { ascending: false });
  if (filter !== "all") query = query.eq("status", filter);

  const { data, error } = await query;
  if (error) throw new Error(error.message);
  const doctors = (data as Doctor[]) ?? [];

  const columns: Column<Doctor>[] = [
    {
      key: "name",
      header: "Name",
      render: (r) => <span className="font-medium">{r.name}</span>,
    },
    { key: "specialty", header: "Specialty", render: (r) => r.specialty },
    {
      key: "country",
      header: "Country",
      render: (r) => <span className="capitalize">{r.country}</span>,
    },
    {
      key: "moh",
      header: "MOH",
      render: (r) => (
        <span className="text-[11px] tracking-[0.15em] uppercase text-taupe">
          {r.moh_status.replace(/_/g, " ")}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (r) => <StatusBadge status={r.status} />,
    },
    {
      key: "created",
      header: "Received",
      render: (r) => fmtDate(r.created_at),
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
            Doctors
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight">
            All submissions
          </h1>
        </div>
        <p className="text-[11px] tracking-[0.15em] uppercase text-taupe">
          {doctors.length} shown
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((f) => {
          const active = filter === f.key;
          const href = f.key === "all" ? "/admin/doctors" : `/admin/doctors?status=${f.key}`;
          return (
            <Link
              key={f.key}
              href={href}
              className={`px-3 py-1.5 text-[11px] tracking-[0.2em] uppercase transition-colors duration-200 ${
                active
                  ? "bg-ink text-bone"
                  : "border border-ink/15 text-taupe hover:border-ink/40 hover:text-ink"
              }`}
            >
              {f.label}
            </Link>
          );
        })}
      </div>

      <DataTable
        rows={doctors}
        columns={columns}
        getRowHref={(r) => `/admin/doctors/${r.id}`}
        emptyMessage="No doctors match this filter yet"
      />
    </div>
  );
}
