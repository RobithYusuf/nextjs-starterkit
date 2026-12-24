"use client";

import { useEffect } from "react";
import Button from "@/components/ui/button/Button";

/** Shown inside the dashboard layout when a page throws. */
export default function DashboardError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    // TODO: report the error to your monitoring service.
    console.error(error);
  }, [error]);

  // Matches the log entry on the server. Never show `error.message` itself.
  const digest =
    error instanceof Error && "digest" in error ? String(error.digest) : null;

  return (
    <div
      role="alert"
      className="flex min-h-96 flex-col items-center justify-center gap-4 rounded-2xl border border-gray-200 bg-white p-6 text-center dark:border-gray-800 dark:bg-white/[0.03]"
    >
      <h1 className="text-xl font-semibold text-gray-800 dark:text-white/90">
        Something went wrong
      </h1>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        This page could not be loaded. Please try again.
        {digest && ` (Error code: ${digest})`}
      </p>
      <Button size="sm" onClick={retry}>
        Try Again
      </Button>
    </div>
  );
}
