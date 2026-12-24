"use client";

import { type ComponentPropsWithRef, useState } from "react";
import { cn } from "@/lib/utils";

interface Option {
  value: string;
  label: string;
}

interface SelectProps extends Omit<
  ComponentPropsWithRef<"select">,
  "onChange" | "value" | "defaultValue" | "multiple"
> {
  options: Option[];
  placeholder?: string;
  /** Set this to control the select from the parent. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}

export default function Select({
  options,
  placeholder = "Select an option",
  value,
  defaultValue = "",
  onChange,
  className,
  ...props
}: SelectProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selectedValue = value ?? internalValue;

  return (
    <select
      className={cn(
        "h-11 w-full appearance-none rounded-lg border border-gray-300 px-4 py-2.5 pr-11 text-sm shadow-theme-xs focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:focus:border-brand-800",
        selectedValue
          ? "text-gray-800 dark:text-white/90"
          : "text-gray-400 dark:text-gray-400",
        className,
      )}
      value={selectedValue}
      onChange={(event) => {
        setInternalValue(event.target.value);
        onChange?.(event.target.value);
      }}
      {...props}
    >
      <option
        value=""
        disabled
        className="text-gray-700 dark:bg-gray-900 dark:text-gray-400"
      >
        {placeholder}
      </option>
      {options.map((option) => (
        <option
          key={option.value}
          value={option.value}
          className="text-gray-700 dark:bg-gray-900 dark:text-gray-400"
        >
          {option.label}
        </option>
      ))}
    </select>
  );
}
