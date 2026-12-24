"use client";

import { useRouter } from "next/navigation";
import {
  type KeyboardEvent as ReactKeyboardEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { searchPages } from "@/config/navigation";
import { cn } from "@/lib/utils";

/** Header search box: jump to any page of the menu. Focus it with ⌘K / Ctrl+K. */
export default function PageSearch() {
  const router = useRouter();
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const results = searchPages(query);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const goTo = (path: string) => {
    setIsOpen(false);
    setQuery("");
    setActiveIndex(0);
    inputRef.current?.blur();
    router.push(path);
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setIsOpen(true);
      if (isOpen && results.length > 0) {
        const step = event.key === "ArrowDown" ? 1 : -1;
        setActiveIndex(
          (index) => (index + step + results.length) % results.length,
        );
      }
    } else if (event.key === "Enter") {
      event.preventDefault();
      const result = results[activeIndex];
      if (isOpen && result) goTo(result.path);
    } else if (event.key === "Escape") {
      setIsOpen(false);
    }
  };

  return (
    <div className="relative">
      <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2">
        <svg
          aria-hidden="true"
          className="fill-gray-500 dark:fill-gray-400"
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M3.04175 9.37363C3.04175 5.87693 5.87711 3.04199 9.37508 3.04199C12.8731 3.04199 15.7084 5.87693 15.7084 9.37363C15.7084 12.8703 12.8731 15.7053 9.37508 15.7053C5.87711 15.7053 3.04175 12.8703 3.04175 9.37363ZM9.37508 1.54199C5.04902 1.54199 1.54175 5.04817 1.54175 9.37363C1.54175 13.6991 5.04902 17.2053 9.37508 17.2053C11.2674 17.2053 13.003 16.5344 14.357 15.4176L17.177 18.238C17.4699 18.5309 17.9448 18.5309 18.2377 18.238C18.5306 17.9451 18.5306 17.4703 18.2377 17.1774L15.418 14.3573C16.5365 13.0033 17.2084 11.2669 17.2084 9.37363C17.2084 5.04817 13.7011 1.54199 9.37508 1.54199Z"
          />
        </svg>
      </span>
      <input
        ref={inputRef}
        type="text"
        role="combobox"
        aria-label="Search pages"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={
          isOpen && results[activeIndex]
            ? `${listId}-${activeIndex}`
            : undefined
        }
        autoComplete="off"
        placeholder="Search pages..."
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setActiveIndex(0);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setIsOpen(false)}
        onKeyDown={handleKeyDown}
        className="h-11 w-full rounded-lg border border-gray-200 bg-transparent py-2.5 pr-14 pl-12 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 focus:outline-hidden xl:w-[430px] dark:border-gray-800 dark:bg-white/[0.03] dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
      />
      <kbd
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-2.5 inline-flex -translate-y-1/2 items-center gap-0.5 rounded-lg border border-gray-200 bg-gray-50 px-[7px] py-[4.5px] font-[inherit] text-xs -tracking-[0.2px] text-gray-500 dark:border-gray-800 dark:bg-white/[0.03] dark:text-gray-400"
      >
        <span> ⌘ </span>
        <span> K </span>
      </kbd>

      <ul
        id={listId}
        role="listbox"
        aria-label="Pages"
        hidden={!isOpen}
        // Keep the focus in the input so a click is not lost to its blur event.
        onMouseDown={(event) => event.preventDefault()}
        className="absolute top-full left-0 z-40 mt-2 custom-scrollbar max-h-80 w-full overflow-y-auto rounded-xl border border-gray-200 bg-white p-2 shadow-theme-lg dark:border-gray-800 dark:bg-gray-dark"
      >
        {results.map((result, index) => (
          <li
            key={result.path}
            id={`${listId}-${index}`}
            role="option"
            aria-selected={index === activeIndex}
            onMouseEnter={() => setActiveIndex(index)}
            onClick={() => goTo(result.path)}
            className={cn(
              "flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-theme-sm text-gray-700 dark:text-gray-300",
              index === activeIndex && "bg-gray-100 dark:bg-white/5",
            )}
          >
            <span className="font-medium">{result.name}</span>
            <span className="text-theme-xs text-gray-500 dark:text-gray-400">
              {result.group}
            </span>
          </li>
        ))}
        {results.length === 0 && (
          <li
            role="option"
            aria-selected={false}
            aria-disabled="true"
            className="px-3 py-2 text-theme-sm text-gray-500 dark:text-gray-400"
          >
            No pages found
          </li>
        )}
      </ul>
    </div>
  );
}
