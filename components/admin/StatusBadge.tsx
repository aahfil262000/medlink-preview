type AnyStatus = string;

const TONE: Record<string, string> = {
  // doctors
  new: "border-gold/40 bg-gold/10 text-gold-deep",
  reviewed: "border-ink/20 bg-ink/[0.04] text-ink-soft",
  matched: "border-blue-600/30 bg-blue-50 text-blue-800",
  placed: "border-emerald-700/30 bg-emerald-50 text-emerald-800",
  not_a_fit: "border-taupe/30 bg-bone-deep/40 text-taupe",
  archived: "border-taupe/30 bg-bone-deep/40 text-taupe",
  // hospitals
  active: "border-emerald-700/30 bg-emerald-50 text-emerald-800",
  filled: "border-blue-600/30 bg-blue-50 text-blue-800",
  // roles
  draft: "border-taupe/30 bg-bone-deep/40 text-taupe",
  live: "border-emerald-700/30 bg-emerald-50 text-emerald-800",
  paused: "border-amber-600/30 bg-amber-50 text-amber-900",
};

const LABEL: Record<string, string> = {
  not_a_fit: "Not a fit",
};

export default function StatusBadge({ status }: { status: AnyStatus }) {
  const tone = TONE[status] ?? "border-ink/15 bg-bone-deep/40 text-ink-soft";
  const label =
    LABEL[status] ??
    status
      .split("_")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] tracking-[0.18em] uppercase ${tone}`}
    >
      {label}
    </span>
  );
}
