"use client";

import dynamic from "next/dynamic";

/**
 * The calendar depends on the visitor's date and time zone, which the server
 * does not know, so it is only rendered in the browser.
 */
const Calendar = dynamic(() => import("@/components/calendar/Calendar"), {
  ssr: false,
  loading: () => (
    <div className="h-[900px] animate-pulse rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]" />
  ),
});

export default Calendar;
