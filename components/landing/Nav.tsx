"use client";

import { useEffect, useState } from "react";
import { useLandingModals } from "./LandingShell";

export default function Nav() {
  const { open } = useLandingModals();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-20 transition-colors duration-200 ${
        scrolled
          ? "border-b border-ink/10 bg-bone/85 backdrop-blur"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="font-display text-2xl tracking-tight text-ink">
          Medlink<span className="italic-gold"> GCC</span>
        </a>

        <nav className="hidden items-center gap-8 sm:flex">
          <a
            href="#roles"
            className="text-[11px] tracking-[0.25em] uppercase text-taupe transition-colors duration-200 hover:text-ink"
          >
            Open roles
          </a>
          <a
            href="#how"
            className="text-[11px] tracking-[0.25em] uppercase text-taupe transition-colors duration-200 hover:text-ink"
          >
            How it works
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => open("doctor")}
            className="hidden border border-ink/30 px-4 py-2 text-[11px] tracking-[0.25em] uppercase text-ink transition-colors duration-200 hover:border-ink hover:bg-ink/[0.03] sm:inline-flex"
          >
            Doctors
          </button>
          <button
            type="button"
            onClick={() => open("hospital")}
            className="bg-ink px-4 py-2 text-[11px] tracking-[0.25em] uppercase text-bone transition-colors duration-200 hover:bg-ink-soft"
          >
            Hospitals
          </button>
        </div>
      </div>
    </header>
  );
}
