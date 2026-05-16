import { type TextareaHTMLAttributes, forwardRef, useId } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  hint?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    { label, hint, error, className = "", id: idProp, ...rest },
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
        <textarea
          id={id}
          ref={ref}
          className={`w-full bg-bone-deep/40 border border-ink/15 px-4 py-3 text-ink placeholder:text-taupe/60 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors duration-200 resize-y min-h-[120px] ${className}`}
          {...rest}
        />
        {error ? (
          <span className="text-[11px] text-red-700">{error}</span>
        ) : hint ? (
          <span className="text-[11px] text-taupe/80">{hint}</span>
        ) : null}
      </div>
    );
  },
);
