"use client";

import { type ComponentPropsWithRef, useState } from "react";
import { cn } from "@/lib/utils";

interface SwitchProps extends Omit<
  ComponentPropsWithRef<"input">,
  "type" | "role" | "onChange" | "color"
> {
  label: string;
  onChange?: (checked: boolean) => void;
  color?: "blue" | "gray";
}

/** On/off control. Uncontrolled by default; pass `checked` to control it. */
export default function Switch({
  label,
  checked,
  defaultChecked = false,
  disabled = false,
  onChange,
  color = "blue",
  className,
  ...props
}: SwitchProps) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isChecked = checked ?? internalChecked;

  return (
    <label
      className={cn(
        "flex cursor-pointer items-center gap-3 text-sm font-medium select-none",
        disabled
          ? "cursor-not-allowed text-gray-400"
          : "text-gray-700 dark:text-gray-400",
        className,
      )}
    >
      <span className="relative">
        <input
          type="checkbox"
          role="switch"
          className="peer sr-only"
          checked={isChecked}
          disabled={disabled}
          onChange={(event) => {
            setInternalChecked(event.target.checked);
            onChange?.(event.target.checked);
          }}
          {...props}
        />
        <span
          className={cn(
            "block h-6 w-11 rounded-full transition duration-150 ease-linear peer-focus-visible:ring-3 peer-focus-visible:ring-brand-500/20",
            disabled
              ? "bg-gray-100 dark:bg-gray-800"
              : !isChecked
                ? "bg-gray-200 dark:bg-white/10"
                : color === "blue"
                  ? "bg-brand-500"
                  : "bg-gray-800 dark:bg-white/10",
          )}
        />
        <span
          className={cn(
            "absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-theme-sm duration-150 ease-linear",
            isChecked && "translate-x-full",
          )}
        />
      </span>
      {label}
    </label>
  );
}
