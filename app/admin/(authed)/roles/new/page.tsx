import Link from "next/link";
import RoleFields from "@/components/admin/RoleFields";
import { createRole } from "@/lib/admin/actions";
import type { CountryCode, RoleStatus } from "@/lib/types";

async function action(formData: FormData) {
  "use server";
  await createRole({
    title: formData.get("title") as string,
    specialty: formData.get("specialty") as string,
    city: formData.get("city") as string,
    country: formData.get("country") as CountryCode,
    short_description: formData.get("short_description") as string,
    full_description: (formData.get("full_description") as string) || null,
    display_company: (formData.get("display_company") as string) || null,
    slug: (formData.get("slug") as string) || undefined,
    status: (formData.get("status") as RoleStatus) || "draft",
    display_order: Number(formData.get("display_order") ?? 0) || 0,
    is_confidential: formData.get("is_confidential") === "true",
    is_featured: formData.get("is_featured") === "true",
  });
}

export default function NewRolePage() {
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
          New role
        </h1>
      </div>

      <form action={action} className="flex flex-col gap-6">
        <RoleFields />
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
            Create role
            <span aria-hidden className="text-gold">→</span>
          </button>
        </div>
      </form>
    </div>
  );
}
