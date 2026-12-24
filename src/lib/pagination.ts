export type PageItem = number | "ellipsis-start" | "ellipsis-end";

/**
 * Page numbers to show: always the first and last page, the current page and
 * its neighbours, with an ellipsis wherever two or more pages are skipped.
 */
export function getPageItems(
  currentPage: number,
  totalPages: number,
): PageItem[] {
  const pages = (from: number, to: number) =>
    Array.from({ length: Math.max(to - from + 1, 0) }, (_, i) => from + i);

  if (totalPages <= 7) return pages(1, totalPages);

  // Keep the number of items constant so the buttons do not jump around.
  const start = Math.min(Math.max(currentPage - 1, 3), totalPages - 4);
  const end = Math.max(Math.min(currentPage + 1, totalPages - 2), 5);

  return [
    1,
    start > 3 ? "ellipsis-start" : 2,
    ...pages(start, end),
    end < totalPages - 2 ? "ellipsis-end" : totalPages - 1,
    totalPages,
  ];
}
