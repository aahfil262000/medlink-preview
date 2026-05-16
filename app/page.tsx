import Nav from "@/components/landing/Nav";
import Hero from "@/components/landing/Hero";
import Stats from "@/components/landing/Stats";
import RoleList from "@/components/landing/RoleList";
import TwoPaths from "@/components/landing/TwoPaths";
import HowItWorks from "@/components/landing/HowItWorks";
import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import { mockRoles } from "@/lib/mockRoles";
import { createServerClient } from "@/lib/supabase/server";
import type { Role } from "@/lib/types";

export const revalidate = 60;

function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

async function getLandingData(): Promise<{
  roles: Role[];
  doctorCount: number;
}> {
  if (!isSupabaseConfigured()) {
    return { roles: mockRoles, doctorCount: 0 };
  }

  try {
    const supabase = await createServerClient();
    const [rolesRes, countRes] = await Promise.all([
      supabase
        .from("roles")
        .select("*")
        .eq("status", "live")
        .order("display_order")
        .limit(8),
      supabase.from("doctors").select("*", { count: "exact", head: true }),
    ]);

    if (rolesRes.error) throw rolesRes.error;

    return {
      roles: (rolesRes.data as Role[]) ?? [],
      doctorCount: countRes.count ?? 0,
    };
  } catch (err) {
    console.error("Landing data fetch failed, falling back to mock:", err);
    return { roles: mockRoles, doctorCount: 0 };
  }
}

export default async function HomePage() {
  const { roles, doctorCount } = await getLandingData();

  return (
    <LandingShell>
      <Nav />
      <main>
        <Hero />
        <Stats doctorCount={doctorCount} roleCount={roles.length} />
        <RoleList roles={roles} />
        <TwoPaths />
        <HowItWorks />
      </main>
      <Footer />
    </LandingShell>
  );
}
