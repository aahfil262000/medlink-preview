import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";
import { updateRole, deleteRole } from "@/lib/admin/actions";
import RoleFields from "@/components/admin/RoleFields";
import type { CountryCode, Role, RoleStatus } from "@/lib/types";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditRolePage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createServerClient();

  const { data: role } = await supabase
    .from("roles")
    .select("*")
    .eq("id", id)
    .single<Role>();

  if (!role) notFound();

  async function saveAction(formData: FormData) {
    "use server";
    await updateRole(id, {
      title: formData.get("title") as string,
      specialty: formData.get("specialty") as string,
      city: formData.get("city") as string,
      country: formData.get("country") as CountryCode,
      short_description: formData.get("short_description") as string,
      full_description: (formData.get("full_description") as string) || null,
      display_company: (formData.get("display_company") as string) || null,
      slug: (formData.get("slug") as string) || undefined,
      status: formData.get("status") as RoleStatus,
      display_order: Number(formData.get("display_order") ?? 0) || 0,
      is_confidential: formData.get("is_confidential") === "true",
      is_featured: formData.get("is_featured") === "true",
    });
    redirect("/admin/roles");
  }

  async function deleteAction() {
    "use server";
    await deleteRole(id);
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <Link
          href="/admin/roles"
          className="text-[11px] tracking-[0.25em] uppercase text-taupe transition-colors hover:text-ink"
        >
          ← All roles
        </Link>
        <h1 className="mt-4 font-display text-4xl leading-tight tracking-tight">
          Edit role
        </h1>
        <p className="mt-2 text-[11px] tracking-[0.2em] uppercase text-taupe">
          /{role.slug}
        </p>
      </div>

      <form action={saveAction} className="flex flex-col gap-6">
        <RoleFields role={role} />
        <div className="flex items-center justify-end gap-3">
          <Link
            href="/admin/roles"
            className="px-5 py-3 text-[11px] tracking-[0.25em] uppercase text-taupe transition-colors hover:text-ink"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="inline-flex items-center gap-3 bg-ink px-6 py-3 text-[11px] tracking-[0.25em] uppercase text-bone transition-colors hover:bg-ink-soft"
          >
            Save changes
            <span aria-hidden className="text-gold">→</span>
          </button>
        </div>
      </form>

      <form
        action={deleteAction}
        className="flex items-center justify-between gap-4 border border-red-700/20 bg-red-50/40 px-5 py-4"
      >
        <p className="text-[11px] tracking-[0.2em] uppercase text-red-800">
          Danger zone — deleting cannot be undone
        </p>
        <button
          type="submit"
          className="border border-red-700/40 px-4 py-2 text-[11px] tracking-[0.2em] uppercase text-red-800 transition-colors hover:bg-red-100"
        >
          Delete role
        </button>
      </form>
    </div>
  );
}
