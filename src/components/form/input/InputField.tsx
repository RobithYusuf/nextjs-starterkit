import { type ComponentPropsWithRef, useId } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends ComponentPropsWithRef<"input"> {
  success?: boolean;
  error?: boolean;
  /** Help or validation message shown below the field. */
  hint?: string;
}

/**
 * Accepts every native input prop, so it works both uncontrolled
 * (`defaultValue`, `name`) and controlled (`value`, `onChange`).
 */
export default function Input({
  type = "text",
  className,
  disabled = false,
  success = false,
  error = false,
  hint,
  "aria-describedby": describedBy,
  ...props
}: InputProps) {
  const hintId = useId();

  return (
    <div className="relative">
      <input
        type={type}
        disabled={disabled}
        aria-invalid={error || undefined}
        aria-describedby={
          [describedBy, hint && hintId].filter(Boolean).join(" ") || undefined
        }
        className={cn(
          "h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800",
          success &&
            "border-success-400 text-success-500 focus:border-success-300 focus:ring-success-500/10 dark:border-success-500 dark:text-success-400",
          error &&
            "border-error-500 text-error-800 focus:border-error-500 focus:ring-error-500/10 dark:border-error-500 dark:text-error-400",
          disabled &&
            "cursor-not-allowed border-gray-300 text-gray-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400",
          className,
        )}
        {...props}
      />

      {hint && (
        <p
          id={hintId}
          className={cn(
            "mt-1.5 text-xs",
            error
              ? "text-error-500"
              : success
                ? "text-success-500"
                : "text-gray-500",
          )}
        >
          {hint}
        </p>
      )}
    </div>
  );
}
