import type { Role, RoleStatus } from "@/lib/types";

const COUNTRY_OPTIONS = [
  { value: "kuwait", label: "Kuwait" },
  { value: "saudi", label: "Saudi Arabia" },
  { value: "uae", label: "United Arab Emirates" },
  { value: "qatar", label: "Qatar" },
  { value: "bahrain", label: "Bahrain" },
  { value: "oman", label: "Oman" },
] as const;

const STATUS_OPTIONS: RoleStatus[] = [
  "draft",
  "live",
  "paused",
  "filled",
  "archived",
];

const cell =
  "w-full bg-bone-deep/30 border border-ink/15 px-3 py-2 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold";
const label = "text-[11px] tracking-[0.25em] uppercase text-taupe";

interface Props {
  role?: Role | null;
}

export default function RoleFields({ role }: Props) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <label className="flex flex-col gap-2 sm:col-span-2">
        <span className={label}>Title</span>
        <input
          name="title"
          type="text"
          required
          defaultValue={role?.title ?? ""}
          placeholder="e.g. General Dentist"
          className={cell}
        />
      </label>

      <label className="flex flex-col gap-2">
        <span className={label}>Specialty</span>
        <input
          name="specialty"
          type="text"
          required
          defaultValue={role?.specialty ?? ""}
          placeholder="e.g. Dentistry"
          className={cell}
        />
      </label>

      <label className="flex flex-col gap-2">
        <span className={label}>City</span>
        <input
          name="city"
          type="text"
          required
          defaultValue={role?.city ?? ""}
          placeholder="e.g. Riyadh"
          className={cell}
        />
      </label>

      <label className="flex flex-col gap-2">
        <span className={label}>Country</span>
        <select
          name="country"
          required
          defaultValue={role?.country ?? ""}
          className={cell}
        >
          <option value="" disabled>
            Select a country
          </option>
          {COUNTRY_OPTIONS.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2">
        <span className={label}>Status</span>
        <select
          name="status"
          required
          defaultValue={role?.status ?? "draft"}
          className={cell}
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2 sm:col-span-2">
        <span className={label}>Short description (shown on landing)</span>
        <input
          name="short_description"
          type="text"
          required
          defaultValue={role?.short_description ?? ""}
          placeholder="e.g. Multi-branch dental group · MOH license required"
          className={cell}
        />
      </label>

      <label className="flex flex-col gap-2 sm:col-span-2">
        <span className={label}>Full description (role detail page)</span>
        <textarea
          name="full_description"
          rows={5}
          defaultValue={role?.full_description ?? ""}
          placeholder="Optional. Day-to-day, requirements, ideal candidate, etc."
          className={cell}
        />
      </label>

      <label className="flex flex-col gap-2">
        <span className={label}>Display company (if confidential)</span>
        <input
          name="display_company"
          type="text"
          defaultValue={role?.display_company ?? ""}
          placeholder="e.g. Leading private medical group"
          className={cell}
        />
      </label>

      <label className="flex flex-col gap-2">
        <span className={label}>Slug (URL)</span>
        <input
          name="slug"
          type="text"
          defaultValue={role?.slug ?? ""}
          placeholder="auto-generated from title if blank"
          className={cell}
        />
      </label>

      <label className="flex flex-col gap-2">
        <span className={label}>Display order</span>
        <input
          name="display_order"
          type="number"
          defaultValue={role?.display_order ?? 0}
          className={cell}
        />
      </label>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:gap-8">
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            name="is_confidential"
            value="true"
            defaultChecked={role?.is_confidential ?? true}
            className="h-4 w-4 accent-ink"
          />
          <span className="text-sm text-ink-soft">Hide real company name</span>
        </label>
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            name="is_featured"
            value="true"
            defaultChecked={role?.is_featured ?? false}
            className="h-4 w-4 accent-ink"
          />
          <span className="text-sm text-ink-soft">Featured on landing</span>
        </label>
      </div>
    </div>
  );
}
