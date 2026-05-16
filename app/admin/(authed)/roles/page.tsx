import Link from "next/link";
import { createServerClient } from "@/lib/supabase/server";
import { updateRole, deleteRole } from "@/lib/admin/actions";
import StatusBadge from "@/components/admin/StatusBadge";
import type { Role, RoleStatus } from "@/lib/types";

export const dynamic = "force-dynamic";

const STATUS_OPTIONS: RoleStatus[] = [
  "draft",
  "live",
  "paused",
  "filled",
  "archived",
];

async function setStatus(id: string, status: RoleStatus) {
  "use server";
  await updateRole(id, { status });
}

async function remove(id: string) {
  "use server";
  await deleteRole(id);
}

export default async function RolesListPage() {
  const supabase = await createServerClient();
  const { data, error } = await supabase
    .from("roles")
    .select("*")
    .order("display_order")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  const roles = (data as Role[]) ?? [];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
            Public roles
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight">
            What the landing shows
          </h1>
          <p className="mt-3 max-w-xl text-sm text-ink-soft">
            Only roles with status <em>live</em> appear on the public landing.
            The landing revalidates within a minute of changes here.
          </p>
        </div>
        <Link
          href="/admin/roles/new"
          className="bg-ink px-5 py-3 text-[11px] tracking-[0.25em] uppercase text-bone transition-colors hover:bg-ink-soft"
        >
          + New role
        </Link>
      </div>

      {roles.length === 0 ? (
        <div className="border border-dashed border-ink/15 bg-bone-deep/20 px-6 py-16 text-center">
          <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
            No roles yet. Create the first one.
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-4">
          {roles.map((r) => (
            <li
              key={r.id}
              className="grid items-start gap-4 border border-ink/10 bg-bone p-5 sm:grid-cols-[1fr_auto] sm:items-center"
            >
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={`/admin/roles/${r.id}`}
                    className="font-display text-2xl leading-tight tracking-tight hover:text-gold-deep"
                  >
                    {r.title}
                  </Link>
                  <StatusBadge status={r.status} />
                  {r.is_featured ? (
                    <span className="rounded-full border border-gold/40 bg-gold/10 px-2 py-0.5 text-[10px] tracking-[0.2em] uppercase text-gold-deep">
                      Featured
                    </span>
                  ) : null}
                </div>
                <p className="text-[11px] tracking-[0.2em] uppercase text-taupe">
                  {r.specialty} · {r.city} · /{r.slug}
                </p>
                <p className="text-sm text-ink-soft">{r.short_description}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
                <form
                  action={async (formData) => {
                    "use server";
                    await setStatus(
                      r.id,
                      formData.get("status") as RoleStatus,
                    );
                  }}
                  className="flex items-center gap-2"
                >
                  <select
                    name="status"
                    defaultValue={r.status}
                    className="bg-bone-deep/40 border border-ink/15 px-2 py-1.5 text-[11px] tracking-[0.15em] uppercase focus:outline-none focus:border-gold"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="border border-ink/15 px-3 py-1.5 text-[11px] tracking-[0.2em] uppercase text-ink transition-colors hover:border-ink hover:bg-ink/[0.03]"
                  >
                    Set
                  </button>
                </form>
                <Link
                  href={`/admin/roles/${r.id}`}
                  className="border border-ink/15 px-3 py-1.5 text-[11px] tracking-[0.2em] uppercase text-ink transition-colors hover:border-ink hover:bg-ink/[0.03]"
                >
                  Edit
                </Link>
                <form
                  action={async () => {
                    "use server";
                    await remove(r.id);
                  }}
                >
                  <button
                    type="submit"
                    className="border border-red-700/30 px-3 py-1.5 text-[11px] tracking-[0.2em] uppercase text-red-800 transition-colors hover:bg-red-50"
                  >
                    Delete
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
