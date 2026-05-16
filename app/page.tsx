import Nav from "@/components/landing/Nav";
import Hero from "@/components/landing/Hero";
import Stats from "@/components/landing/Stats";
import RoleList from "@/components/landing/RoleList";
import TwoPaths from "@/components/landing/TwoPaths";
import HowItWorks from "@/components/landing/HowItWorks";
import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import { mockRoles } from "@/lib/mockRoles";

// Static export only — no async fetch, no Supabase. The full app on main
// uses request-time data; this branch is for doctor preview.
export default function HomePage() {
  return (
    <LandingShell>
      <Nav />
      <main>
        <Hero />
        <Stats doctorCount={0} roleCount={mockRoles.length} />
        <RoleList roles={mockRoles} />
        <TwoPaths />
        <HowItWorks />
      </main>
      <Footer />
    </LandingShell>
  );
}
