"use client";

import ErrorScreen, {
  errorActionClasses,
} from "@/components/common/ErrorScreen";
import "./globals.css";

/** Last resort: replaces the whole page, so it renders its own <html>. */
export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="en">
      <body>
        <title>Something went wrong</title>
        <ErrorScreen code="500" message="Something went wrong on our side.">
          <button type="button" onClick={retry} className={errorActionClasses}>
            Try Again
          </button>
        </ErrorScreen>
      </body>
    </html>
  );
}
