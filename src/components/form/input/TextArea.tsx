import { type ComponentPropsWithRef, useId } from "react";
import { cn } from "@/lib/utils";

interface TextAreaProps extends Omit<
  ComponentPropsWithRef<"textarea">,
  "onChange"
> {
  onChange?: (value: string) => void;
  error?: boolean;
  /** Help or validation message shown below the field. */
  hint?: string;
}

export default function TextArea({
  placeholder = "Enter your message",
  rows = 3,
  onChange,
  className,
  disabled = false,
  error = false,
  hint,
  "aria-describedby": describedBy,
  ...props
}: TextAreaProps) {
  const hintId = useId();

  return (
    <div className="relative">
      <textarea
        placeholder={placeholder}
        rows={rows}
        disabled={disabled}
        onChange={(event) => onChange?.(event.target.value)}
        aria-invalid={error || undefined}
        aria-describedby={
          [describedBy, hint && hintId].filter(Boolean).join(" ") || undefined
        }
        className={cn(
          "w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800",
          error &&
            "border-error-500 focus:border-error-300 focus:ring-error-500/10 dark:border-error-500 dark:focus:border-error-800",
          disabled &&
            "cursor-not-allowed bg-gray-100 text-gray-500 opacity-50 dark:bg-gray-800 dark:text-gray-400",
          className,
        )}
        {...props}
      />
      {hint && (
        <p
          id={hintId}
          className={cn(
            "mt-2 text-sm",
            error ? "text-error-500" : "text-gray-500 dark:text-gray-400",
          )}
        >
          {hint}
        </p>
      )}
    </div>
  );
}
