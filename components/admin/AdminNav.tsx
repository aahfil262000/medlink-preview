"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTransition } from "react";
import { signOut } from "@/lib/admin/actions";

const NAV_ITEMS = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/doctors", label: "Doctors" },
  { href: "/admin/hospitals", label: "Hospitals" },
  { href: "/admin/roles", label: "Roles" },
  { href: "/admin/matches", label: "Matches" },
] as const;

interface AdminNavProps {
  email?: string | null;
}

export default function AdminNav({ email }: AdminNavProps) {
  const pathname = usePathname();
  const [signingOut, startTransition] = useTransition();

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-10 border-b border-ink/10 bg-bone/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4">
        <div className="flex items-center gap-10">
          <Link
            href="/admin"
            className="font-display text-xl tracking-tight text-ink"
          >
            Medlink<span className="italic-gold"> GCC</span>
            <span className="ml-2 text-[11px] tracking-[0.25em] uppercase text-taupe">
              Admin
            </span>
          </Link>
          <nav className="hidden items-center gap-6 sm:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[11px] tracking-[0.25em] uppercase transition-colors duration-200 ${
                  isActive(item.href)
                    ? "text-ink"
                    : "text-taupe hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          {email ? (
            <span className="hidden text-[11px] tracking-[0.15em] uppercase text-taupe sm:inline">
              {email}
            </span>
          ) : null}
          <form
            action={() => {
              startTransition(async () => {
                await signOut();
              });
            }}
          >
            <button
              type="submit"
              disabled={signingOut}
              className="border border-ink/30 px-4 py-2 text-[11px] tracking-[0.25em] uppercase text-ink transition-colors duration-200 hover:border-ink hover:bg-ink/[0.03] disabled:opacity-60"
            >
              {signingOut ? "Signing out…" : "Sign out"}
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
