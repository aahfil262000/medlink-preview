import Nav from "@/components/landing/Nav";
import Hero from "@/components/landing/Hero";
import Stats from "@/components/landing/Stats";
import RoleList from "@/components/landing/RoleList";
import TwoPaths from "@/components/landing/TwoPaths";
import HowItWorks from "@/components/landing/HowItWorks";
import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import { mockRoles } from "@/lib/mockRoles";

export const revalidate = 60;

export default async function HomePage() {
  // Phase 3 will swap these for live Supabase queries. Until the DB exists we
  // use the seed data from the spec so the landing renders the right shape.
  const roles = mockRoles;
  const doctorCount = 0;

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
