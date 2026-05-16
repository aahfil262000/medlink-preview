import { type SelectHTMLAttributes, forwardRef, useId } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  hint?: string;
  error?: string;
  options: ReadonlyArray<{ value: string; label: string }>;
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    {
      label,
      hint,
      error,
      options,
      placeholder,
      className = "",
      id: idProp,
      ...rest
    },
    ref,
  ) {
    const reactId = useId();
    const id = idProp ?? reactId;
    return (
      <div className="flex flex-col gap-2">
        <label
          htmlFor={id}
          className="text-[11px] tracking-[0.25em] uppercase text-taupe"
        >
          {label}
        </label>
        <select
          id={id}
          ref={ref}
          className={`w-full bg-bone-deep/40 border border-ink/15 px-4 py-3 text-ink focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors duration-200 ${className}`}
          {...rest}
        >
          {placeholder ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        {error ? (
          <span className="text-[11px] text-red-700">{error}</span>
        ) : hint ? (
          <span className="text-[11px] text-taupe/80">{hint}</span>
        ) : null}
      </div>
    );
  },
);
