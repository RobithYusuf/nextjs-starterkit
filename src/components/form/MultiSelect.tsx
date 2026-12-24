"use client";

import {
  type KeyboardEvent as ReactKeyboardEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";

interface Option {
  value: string;
  text: string;
}

interface MultiSelectProps {
  label: string;
  options: Option[];
  defaultSelected?: string[];
  onChange?: (selected: string[]) => void;
  placeholder?: string;
  /** Submit the selected values with the surrounding form under this name. */
  name?: string;
  disabled?: boolean;
}

export default function MultiSelect({
  label,
  options,
  defaultSelected = [],
  onChange,
  placeholder = "Select option",
  name,
  disabled = false,
}: MultiSelectProps) {
  const id = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [selected, setSelected] = useState(defaultSelected);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  const toggleOption = (value: string) => {
    const next = selected.includes(value)
      ? selected.filter((item) => item !== value)
      : [...selected, value];
    setSelected(next);
    onChange?.(next);
  };

  const handleKeyDown = (event: ReactKeyboardEvent) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) return setIsOpen(true);
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActiveIndex((index) =>
        Math.min(Math.max(index + step, 0), options.length - 1),
      );
    } else if (isOpen && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      const option = options[activeIndex];
      if (option) toggleOption(option.value);
    } else if (isOpen && event.key === "Escape") {
      // Do not let the same key press close a surrounding modal.
      event.preventDefault();
      event.stopPropagation();
      setIsOpen(false);
    } else if (event.key === "Tab") {
      setIsOpen(false);
    }
  };

  const selectedOptions = options.filter(({ value }) =>
    selected.includes(value),
  );

  return (
    <div className="w-full">
      <span
        id={`${id}-label`}
        className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"
      >
        {label}
      </span>

      <div ref={wrapperRef} className="relative w-full">
        {name &&
          !disabled &&
          selected.map((value) => (
            <input key={value} type="hidden" name={name} value={value} />
          ))}
        <div
          // Mouse shortcut: the whole field opens the list, not just the arrow.
          onClick={(event) => {
            if (disabled || (event.target as HTMLElement).closest("button")) {
              return;
            }
            toggleRef.current?.focus();
            setIsOpen((prev) => !prev);
          }}
          className={cn(
            "flex min-h-11 cursor-pointer rounded-lg border border-gray-300 py-1.5 pr-3 pl-3 shadow-theme-xs transition focus-within:border-brand-300 focus-within:shadow-focus-ring dark:border-gray-700 dark:bg-gray-900 dark:focus-within:border-brand-300",
            disabled && "cursor-not-allowed opacity-50",
          )}
        >
          <div className="flex flex-auto flex-wrap items-center gap-2">
            {selectedOptions.length === 0 && (
              <span className="p-1 text-sm text-gray-800 dark:text-white/90">
                {placeholder}
              </span>
            )}
            {selectedOptions.map(({ value, text }) => (
              <span
                key={value}
                className="group flex items-center rounded-full border-[0.7px] border-transparent bg-gray-100 py-1 pr-2 pl-2.5 text-sm text-gray-800 hover:border-gray-200 dark:bg-gray-800 dark:text-white/90 dark:hover:border-gray-800"
              >
                {text}
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    toggleOption(value);
                    toggleRef.current?.focus();
                  }}
                  aria-label={`Remove ${text}`}
                  className="ml-2 text-gray-500 group-hover:text-gray-400 dark:text-gray-400"
                >
                  <svg
                    aria-hidden="true"
                    className="fill-current"
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M3.40717 4.46881C3.11428 4.17591 3.11428 3.70104 3.40717 3.40815C3.70006 3.11525 4.17494 3.11525 4.46783 3.40815L6.99943 5.93975L9.53095 3.40822C9.82385 3.11533 10.2987 3.11533 10.5916 3.40822C10.8845 3.70112 10.8845 4.17599 10.5916 4.46888L8.06009 7.00041L10.5916 9.53193C10.8845 9.82482 10.8845 10.2997 10.5916 10.5926C10.2987 10.8855 9.82385 10.8855 9.53095 10.5926L6.99943 8.06107L4.46783 10.5927C4.17494 10.8856 3.70006 10.8856 3.40717 10.5927C3.11428 10.2998 3.11428 9.8249 3.40717 9.53201L5.93877 7.00041L3.40717 4.46881Z"
                    />
                  </svg>
                </button>
              </span>
            ))}
          </div>
          <button
            ref={toggleRef}
            type="button"
            role="combobox"
            disabled={disabled}
            aria-haspopup="listbox"
            aria-expanded={isOpen}
            aria-controls={`${id}-list`}
            aria-labelledby={`${id}-label`}
            aria-activedescendant={
              isOpen ? `${id}-option-${activeIndex}` : undefined
            }
            onClick={() => setIsOpen((prev) => !prev)}
            onKeyDown={handleKeyDown}
            className="flex w-7 shrink-0 items-center justify-center text-gray-700 outline-hidden dark:text-gray-400"
          >
            <svg
              aria-hidden="true"
              className={cn("stroke-current", isOpen && "rotate-180")}
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.79175 7.39551L10.0001 12.6038L15.2084 7.39551"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <ul
          id={`${id}-list`}
          role="listbox"
          aria-multiselectable="true"
          aria-labelledby={`${id}-label`}
          hidden={!isOpen}
          className="absolute top-full left-0 z-40 mt-2 custom-scrollbar max-h-60 w-full overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-theme-lg dark:border-gray-800 dark:bg-gray-900"
        >
          {options.map((option, index) => {
            const isSelected = selected.includes(option.value);
            return (
              <li
                key={option.value}
                id={`${id}-option-${index}`}
                role="option"
                aria-selected={isSelected}
                // Keep the focus on the button so the arrow keys keep working.
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => toggleOption(option.value)}
                className={cn(
                  "cursor-pointer border-b border-gray-200 px-4 py-2 leading-6 text-gray-800 last:border-b-0 dark:border-gray-800 dark:text-white/90",
                  isSelected && "bg-brand-50 dark:bg-brand-500/15",
                  index === activeIndex && "bg-gray-100 dark:bg-white/5",
                  index === activeIndex &&
                    isSelected &&
                    "bg-brand-100 dark:bg-brand-500/25",
                )}
              >
                {option.text}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
