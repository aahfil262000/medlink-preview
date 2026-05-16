interface StatsProps {
  doctorCount: number;
  roleCount: number;
}

function formatDoctorCount(count: number): string {
  if (count < 100) return "120+";
  const floored = Math.floor(count / 10) * 10;
  return `${floored}+`;
}

export default function Stats({ doctorCount, roleCount }: StatsProps) {
  const stats = [
    { value: formatDoctorCount(doctorCount), label: "Doctors in network" },
    { value: `${roleCount}`, label: "Live roles" },
    { value: "6", label: "GCC countries" },
    { value: "48h", label: "Reply time" },
  ];

  return (
    <section className="relative z-10 border-t border-ink/10 bg-bone">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="grid grid-cols-2 gap-y-12 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-3">
              <p className="font-display text-5xl leading-none tracking-tight text-ink sm:text-6xl">
                {s.value}
              </p>
              <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
