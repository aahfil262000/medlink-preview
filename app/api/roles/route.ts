import { NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";
import { mockRoles } from "@/lib/mockRoles";

export const runtime = "nodejs";
export const revalidate = 60;

function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ roles: mockRoles, source: "mock" });
  }

  const supabase = await createServerClient();
  const { data, error } = await supabase
    .from("roles")
    .select("*")
    .eq("status", "live")
    .order("display_order");

  if (error) {
    console.error("Roles fetch error:", error);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }

  return NextResponse.json({ roles: data ?? [], source: "supabase" });
}
