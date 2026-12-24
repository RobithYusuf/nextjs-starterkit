/** Shown while a dashboard page waits for its data. */
export default function Loading() {
  return (
    <div role="status" className="flex min-h-96 items-center justify-center">
      <span className="size-10 animate-spin rounded-full border-4 border-gray-200 border-t-brand-500 dark:border-gray-800 dark:border-t-brand-500" />
      <span className="sr-only">Loading...</span>
    </div>
  );
}
