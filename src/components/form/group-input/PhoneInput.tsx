"use client";

import { type ComponentPropsWithRef, useState } from "react";
import { cn } from "@/lib/utils";

interface Country {
  /** Shown in the list, e.g. "US". */
  code: string;
  /** Dial code, e.g. "+1". */
  label: string;
}

interface PhoneInputProps extends Omit<
  ComponentPropsWithRef<"input">,
  "type" | "value" | "defaultValue" | "onChange"
> {
  countries: Country[];
  /** Country selected at first; the first one of the list by default. */
  defaultCountry?: string;
  onChange?: (phoneNumber: string) => void;
  selectPosition?: "start" | "end";
}

export default function PhoneInput({
  countries,
  defaultCountry,
  placeholder = "+1 (555) 000-0000",
  onChange,
  selectPosition = "start",
  className,
  disabled,
  ...props
}: PhoneInputProps) {
  const dialCodeOf = (code: string) =>
    countries.find((country) => country.code === code)?.label ?? "";

  const [countryCode, setCountryCode] = useState(
    defaultCountry ?? countries[0]?.code ?? "",
  );
  const [phoneNumber, setPhoneNumber] = useState(() => dialCodeOf(countryCode));

  const updatePhoneNumber = (next: string) => {
    setPhoneNumber(next);
    onChange?.(next);
  };

  const handleCountryChange = (nextCode: string) => {
    const previousDialCode = dialCodeOf(countryCode);
    // Swap the dial code but keep the number that was already typed.
    const localNumber = phoneNumber.startsWith(previousDialCode)
      ? phoneNumber.slice(previousDialCode.length)
      : "";
    setCountryCode(nextCode);
    updatePhoneNumber(dialCodeOf(nextCode) + localNumber);
  };

  const isStart = selectPosition === "start";

  return (
    <div className="relative flex">
      <div className={cn("absolute", isStart ? "left-0" : "right-0")}>
        <select
          aria-label="Country"
          disabled={disabled}
          value={countryCode}
          onChange={(event) => handleCountryChange(event.target.value)}
          className={cn(
            "appearance-none border-0 border-gray-200 bg-transparent bg-none py-3 pr-8 pl-3.5 leading-tight text-gray-700 focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 focus:outline-hidden dark:border-gray-800 dark:text-gray-400",
            isStart ? "rounded-l-lg border-r" : "rounded-r-lg border-l",
          )}
        >
          {countries.map((country) => (
            <option
              key={country.code}
              value={country.code}
              className="text-gray-700 dark:bg-gray-900 dark:text-gray-400"
            >
              {country.code}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-700 dark:text-gray-400">
          <svg
            aria-hidden="true"
            className="stroke-current"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.79175 7.396L10.0001 12.6043L15.2084 7.396"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      <input
        type="tel"
        autoComplete="tel"
        disabled={disabled}
        value={phoneNumber}
        onChange={(event) => updatePhoneNumber(event.target.value)}
        placeholder={placeholder}
        className={cn(
          "h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-3 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800",
          isStart ? "pl-[84px]" : "pr-[84px]",
          className,
        )}
        {...props}
      />
    </div>
  );
}
