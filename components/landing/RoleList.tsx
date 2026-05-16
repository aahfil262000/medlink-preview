import type { Role } from "@/lib/types";

const COUNTRY_LABEL: Record<string, string> = {
  kuwait: "Kuwait",
  saudi: "Saudi Arabia",
  uae: "UAE",
  qatar: "Qatar",
  bahrain: "Bahrain",
  oman: "Oman",
  other: "Other",
};

interface RoleListProps {
  roles: Role[];
}

export default function RoleList({ roles }: RoleListProps) {
  return (
    <section
      id="roles"
      className="relative z-10 border-t border-ink/10 bg-bone-deep/40"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <div className="flex items-end justify-between gap-8">
          <div>
            <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
              Currently searching
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[1.1] tracking-tight sm:text-5xl">
              Selected roles, <span className="italic-gold">all confidential.</span>
            </h2>
          </div>
        </div>

        {roles.length === 0 ? (
          <p className="mt-16 text-sm text-taupe">
            No live roles right now. Check back soon — we update weekly.
          </p>
        ) : (
          <ul className="mt-16 divide-y divide-ink/10 border-y border-ink/10">
            {roles.map((r) => (
              <li
                key={r.id}
                className="group grid gap-2 py-8 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8"
              >
                <div className="flex flex-col gap-2">
                  <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
                    {r.specialty} · {r.city}, {COUNTRY_LABEL[r.country] ?? r.country}
                  </p>
                  <h3 className="font-display text-3xl leading-tight tracking-tight">
                    {r.title}
                  </h3>
                  <p className="text-sm text-ink-soft">{r.short_description}</p>
                </div>
                {r.is_featured ? (
                  <span className="self-start rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[10px] tracking-[0.2em] uppercase text-gold-deep sm:self-center">
                    Featured
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
