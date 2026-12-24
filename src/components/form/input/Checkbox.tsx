import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";

interface CheckboxProps extends Omit<
  ComponentPropsWithRef<"input">,
  "type" | "checked" | "onChange"
> {
  label?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export default function Checkbox({
  label,
  checked,
  onChange,
  className,
  disabled = false,
  ...props
}: CheckboxProps) {
  return (
    <label
      className={cn(
        "group flex cursor-pointer items-center space-x-3",
        disabled && "cursor-not-allowed opacity-60",
      )}
    >
      <div className="relative h-5 w-5">
        <input
          type="checkbox"
          className={cn(
            "h-5 w-5 cursor-pointer appearance-none rounded-md border border-gray-300 checked:border-transparent checked:bg-brand-500 focus-visible:ring-3 focus-visible:ring-brand-500/20 focus-visible:outline-hidden disabled:opacity-60 dark:border-gray-700",
            className,
          )}
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          disabled={disabled}
          {...props}
        />
        {checked && (
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform"
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
          >
            <path
              d="M11.6666 3.5L5.24992 9.91667L2.33325 7"
              stroke="white"
              strokeWidth="1.94437"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
        {disabled && !checked && (
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform"
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
          >
            <path
              d="M11.6666 3.5L5.24992 9.91667L2.33325 7"
              stroke="#E4E7EC"
              strokeWidth="2.33333"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
      {label && (
        <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
          {label}
        </span>
      )}
    </label>
  );
}
