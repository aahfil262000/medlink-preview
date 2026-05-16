const steps = [
  {
    n: "01",
    title: "You share",
    body: "A doctor sends their profile, or a hospital sends a confidential brief. No public CV, no public listing.",
  },
  {
    n: "02",
    title: "We review",
    body: "A human reads every submission within 48 hours. We only introduce people when the fit is real.",
  },
  {
    n: "03",
    title: "We introduce",
    body: "Direct introductions on WhatsApp or email. You decide what happens next. Free until a placement is made.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how"
      className="relative z-10 border-t border-ink/10 bg-bone"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
          How it works
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[1.1] tracking-tight sm:text-5xl">
          A quiet introduction, <span className="italic-gold">not a job board.</span>
        </h2>

        <div className="mt-16 grid gap-12 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="flex flex-col gap-4">
              <p className="font-display text-2xl text-gold">{s.n}</p>
              <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
                {s.title}
              </p>
              <p className="text-sm leading-relaxed text-ink-soft">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
