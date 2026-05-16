import Link from "next/link";
import { createServerClient } from "@/lib/supabase/server";
import StatCard from "@/components/admin/StatCard";
import StatusBadge from "@/components/admin/StatusBadge";
import DataTable, { type Column } from "@/components/admin/DataTable";
import type { Doctor, Hospital } from "@/lib/types";

export const dynamic = "force-dynamic";

function startOfWeek() {
  const d = new Date();
  const day = d.getDay(); // 0 = Sunday
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - day);
  return d.toISOString();
}

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}

export default async function AdminDashboardPage() {
  const supabase = await createServerClient();
  const weekStart = startOfWeek();

  const [newDoctorsRes, newHospitalsRes, liveRolesRes, pendingMatchesRes] =
    await Promise.all([
      supabase
        .from("doctors")
        .select("*", { count: "exact", head: true })
        .gte("created_at", weekStart),
      supabase
        .from("hospitals")
        .select("*", { count: "exact", head: true })
        .gte("created_at", weekStart),
      supabase
        .from("roles")
        .select("*", { count: "exact", head: true })
        .eq("status", "live"),
      supabase
        .from("doctors")
        .select("*", { count: "exact", head: true })
        .eq("status", "matched"),
    ]);

  const [recentDoctorsRes, recentHospitalsRes] = await Promise.all([
    supabase
      .from("doctors")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("hospitals")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const recentDoctors = (recentDoctorsRes.data as Doctor[]) ?? [];
  const recentHospitals = (recentHospitalsRes.data as Hospital[]) ?? [];

  const doctorColumns: Column<Doctor>[] = [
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

  const hospitalColumns: Column<Hospital>[] = [
    {
      key: "name",
      header: "Company",
      render: (r) => <span className="font-medium">{r.company_name}</span>,
    },
    {
      key: "specialty",
      header: "Specialty",
      render: (r) => r.specialty_needed,
    },
    {
      key: "country",
      header: "Country",
      render: (r) => <span className="capitalize">{r.country}</span>,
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
    <div className="flex flex-col gap-12">
      <div>
        <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
          Overview
        </p>
        <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight">
          This week
        </h1>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          value={newDoctorsRes.count ?? 0}
          label="New doctors"
          hint="Since Sunday"
        />
        <StatCard
          value={newHospitalsRes.count ?? 0}
          label="New hospitals"
          hint="Since Sunday"
        />
        <StatCard value={liveRolesRes.count ?? 0} label="Live roles" />
        <StatCard
          value={pendingMatchesRes.count ?? 0}
          label="Pending matches"
          hint="Awaiting placement"
        />
      </div>

      <section className="flex flex-col gap-5">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-2xl leading-tight tracking-tight">
            Recent doctors
          </h2>
          <Link
            href="/admin/doctors"
            className="text-[11px] tracking-[0.25em] uppercase text-taupe transition-colors hover:text-ink"
          >
            All doctors →
          </Link>
        </div>
        <DataTable
          rows={recentDoctors}
          columns={doctorColumns}
          getRowHref={(r) => `/admin/doctors/${r.id}`}
          emptyMessage="No doctor submissions yet"
        />
      </section>

      <section className="flex flex-col gap-5">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-2xl leading-tight tracking-tight">
            Recent hospitals
          </h2>
          <Link
            href="/admin/hospitals"
            className="text-[11px] tracking-[0.25em] uppercase text-taupe transition-colors hover:text-ink"
          >
            All hospitals →
          </Link>
        </div>
        <DataTable
          rows={recentHospitals}
          columns={hospitalColumns}
          getRowHref={(r) => `/admin/hospitals/${r.id}`}
          emptyMessage="No hospital briefs yet"
        />
      </section>
    </div>
  );
}
