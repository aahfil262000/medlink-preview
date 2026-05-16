interface StatCardProps {
  value: number | string;
  label: string;
  hint?: string;
}

export default function StatCard({ value, label, hint }: StatCardProps) {
  return (
    <div className="flex flex-col gap-3 border border-ink/10 bg-bone-deep/30 p-6">
      <p className="text-[11px] tracking-[0.25em] uppercase text-taupe">
        {label}
      </p>
      <p className="font-display text-5xl leading-none tracking-tight">
        {value}
      </p>
      {hint ? (
        <p className="text-[11px] tracking-[0.15em] uppercase text-taupe/80">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
