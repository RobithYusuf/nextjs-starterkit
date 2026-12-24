import type { AuthFormState } from "@/lib/auth-validation";
import { cn } from "@/lib/utils";

/** General message returned by an auth action; field errors are separate. */
export default function AuthMessage({
  state,
  className,
}: {
  state: AuthFormState;
  className?: string;
}) {
  // The live region must exist before the message for it to be announced.
  return (
    <div role="status" className={cn(!state.message && "hidden", className)}>
      {state.message && (
        <p
          className={cn(
            "rounded-lg border px-4 py-3 text-sm",
            state.status === "error"
              ? "border-error-500/30 bg-error-50 text-error-700 dark:bg-error-500/15 dark:text-error-400"
              : "border-blue-light-500/30 bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-400",
          )}
        >
          {state.message}
        </p>
      )}
    </div>
  );
}
