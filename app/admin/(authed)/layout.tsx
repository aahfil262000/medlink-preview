import { redirect } from "next/navigation";
import AdminNav from "@/components/admin/AdminNav";
import { createServerClient } from "@/lib/supabase/server";

function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Middleware already enforces auth on /admin/*, but server components on
  // the page also need to know the current user (e.g. for the email pill in
  // the nav) and should defend against a bypassed middleware.
  if (!isSupabaseConfigured()) {
    redirect("/admin/login?reason=unconfigured");
  }

  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-bone">
      <AdminNav email={user.email} />
      <main className="mx-auto max-w-7xl px-6 py-10">{children}</main>
    </div>
  );
}
