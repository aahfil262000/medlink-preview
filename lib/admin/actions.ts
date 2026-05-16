"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";
import type {
  DoctorStatus,
  HospitalStatus,
  RoleStatus,
} from "@/lib/types";

export async function signOut() {
  const supabase = await createServerClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

// ============ DOCTORS ============

export async function updateDoctor(
  id: string,
  patch: {
    status?: DoctorStatus;
    internal_notes?: string | null;
    matched_role_id?: string | null;
  },
) {
  const supabase = await createServerClient();
  const { error } = await supabase
    .from("doctors")
    .update(patch)
    .eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath(`/admin/doctors/${id}`);
  revalidatePath("/admin/doctors");
  revalidatePath("/admin/matches");
  revalidatePath("/admin");
}

// ============ HOSPITALS ============

export async function updateHospital(
  id: string,
  patch: {
    status?: HospitalStatus;
    internal_notes?: string | null;
  },
) {
  const supabase = await createServerClient();
  const { error } = await supabase
    .from("hospitals")
    .update(patch)
    .eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath(`/admin/hospitals/${id}`);
  revalidatePath("/admin/hospitals");
  revalidatePath("/admin");
}

// ============ ROLES ============

function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

interface RoleInput {
  slug?: string;
  title: string;
  specialty: string;
  city: string;
  country: string;
  short_description: string;
  full_description?: string | null;
  is_confidential?: boolean;
  display_company?: string | null;
  is_featured?: boolean;
  status?: RoleStatus;
  hospital_id?: string | null;
  display_order?: number;
}

export async function createRole(input: RoleInput) {
  const supabase = await createServerClient();
  const slug = input.slug?.trim() || slugify(input.title);

  const { data, error } = await supabase
    .from("roles")
    .insert([{ ...input, slug }])
    .select()
    .single();
  if (error) throw new Error(error.message);

  revalidatePath("/");
  revalidatePath("/admin/roles");
  revalidatePath("/admin");

  redirect(`/admin/roles/${data.id}`);
}

export async function updateRole(id: string, patch: Partial<RoleInput>) {
  const supabase = await createServerClient();
  const { error } = await supabase.from("roles").update(patch).eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/");
  revalidatePath("/admin/roles");
  revalidatePath(`/admin/roles/${id}`);
  revalidatePath("/admin");
}

export async function deleteRole(id: string) {
  const supabase = await createServerClient();
  const { error } = await supabase.from("roles").delete().eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/");
  revalidatePath("/admin/roles");
  revalidatePath("/admin");

  redirect("/admin/roles");
}
