import Link from "next/link";
import { createServerClient } from "@/lib/supabase/server";
import DataTable, { type Column } from "@/components/admin/DataTable";
import StatusBadge from "@/components/admin/StatusBadge";
import type { Hospital, HospitalStatus } from "@/lib/types";

export const dynamic = "force-dynamic";

const FILTERS: Array<{ key: "all" | HospitalStatus; label: string }> = [
  { key: "all", label: "All" },
  { key: "new", label: "New" },
  { key: "reviewed", label: "Reviewed" },
  { key: "active", label: "Active" },
  { key: "filled", label: "Filled" },
  { key: "archived", label: "Archived" },
];

const URGENCY_LABEL: Record<string, string> = {
  urgent: "Urgent",
  "1_3_months": "1–3 months",
  "3_6_months": "3–6 months",
  building_bench: "Building bench",
};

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

export default async function HospitalsListPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const filter = (params.status ?? "all") as "all" | HospitalStatus;

  const supabase = await createServerClient();
  let query = supabase
    .from("hospitals")
    .select("*")
    .order("created_at", { ascending: false });
  if (filter !== "all") query = query.eq("status", filter);

  const { data, error } = await query;
  if (error) throw new Error(error.message);
  const hospitals = (data as Hospital[]) ?? [];

  const columns: Column<Hospital>[] = [
    {
      key: "name",
      header: "Company",
      render: (r) => <span className="font-medium">{r.company_name}</span>,
    },
    {
      key: "specialty",
      header: "Specialty needed",
      render: (r) => r.specialty_needed,
    },
    {
      key: "country",
      header: "Country",
      render: (r) => <span className="capitalize">{r.country}</span>,
    },
    {
      key: "urgency",
      header: "Urgency",
      render: (r) => URGENCY_LABEL[r.urgency] ?? r.urgency,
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
            Hospitals
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight">
            All briefs
          </h1>
        </div>
        <p className="text-[11px] tracking-[0.15em] uppercase text-taupe">
          {hospitals.length} shown
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((f) => {
          const active = filter === f.key;
          const href = f.key === "all" ? "/admin/hospitals" : `/admin/hospitals?status=${f.key}`;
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
        rows={hospitals}
        columns={columns}
        getRowHref={(r) => `/admin/hospitals/${r.id}`}
        emptyMessage="No hospital briefs match this filter yet"
      />
    </div>
  );
}
