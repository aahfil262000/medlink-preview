export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 border-t border-ink/10 bg-bone">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-3">
          <div>
            <p className="font-display text-3xl tracking-tight">
              Medlink<span className="italic-gold"> GCC</span>
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
              Confidential, human-reviewed introductions between Gulf doctors
              and the hospitals hiring them.
            </p>
          </div>

          <div>
            <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
              For doctors
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              <li>Share your profile</li>
              <li>Confidential by default</li>
              <li>Free during launch</li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
              For hospitals
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              <li>Tell us what you need</li>
              <li>Reviewed within 48 hours</li>
              <li>No commission until placement</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-ink/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-[11px] tracking-[0.2em] uppercase text-taupe">
            © {year} Medlink GCC · All searches handled with discretion
          </p>
          <a
            href="mailto:hello@medlinkgcc.com"
            className="text-[11px] tracking-[0.2em] uppercase text-taupe transition-colors hover:text-gold"
          >
            hello@medlinkgcc.com
          </a>
        </div>
      </div>
    </footer>
  );
}
