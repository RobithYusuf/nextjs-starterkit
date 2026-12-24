import { getPageItems } from "@/lib/pagination";
import { cn } from "@/lib/utils";

type PaginationProps = {
  /** Current page, starting at 1. */
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const stepClasses =
  "flex h-10 items-center justify-center rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-700 shadow-theme-xs hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03]";

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        className={stepClasses}
      >
        Previous
      </button>
      {getPageItems(currentPage, totalPages).map((item) =>
        typeof item === "number" ? (
          <button
            key={item}
            type="button"
            onClick={() => onPageChange(item)}
            aria-label={`Page ${item}`}
            aria-current={item === currentPage ? "page" : undefined}
            className={cn(
              "flex h-10 min-w-10 items-center justify-center rounded-lg px-2 text-sm font-medium",
              item === currentPage
                ? "bg-brand-500 text-white"
                : "text-gray-700 hover:bg-brand-500/[0.08] hover:text-brand-500 dark:text-gray-400 dark:hover:text-brand-500",
            )}
          >
            {item}
          </button>
        ) : (
          <span
            key={item}
            aria-hidden="true"
            className="flex h-10 min-w-10 items-center justify-center text-gray-500"
          >
            …
          </span>
        ),
      )}
      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className={stepClasses}
      >
        Next
      </button>
    </nav>
  );
}
