import type { CalendarOptions } from "@fullcalendar/react";
import type { EventColor } from "@/components/calendar/events";
import { cn } from "@/lib/utils";

const focusRing =
  "focus-visible:ring-3 focus-visible:ring-brand-500/20 focus-visible:outline-hidden";
const line = "border-gray-200 dark:border-gray-800";

const eventColors: Record<EventColor, { block: string; bar: string }> = {
  danger: { block: "bg-error-50", bar: "bg-error-500" },
  success: { block: "bg-success-50", bar: "bg-success-500" },
  primary: { block: "bg-brand-50", bar: "bg-brand-500" },
  warning: { block: "bg-orange-50", bar: "bg-orange-500" },
};

const colorsOf = (color: unknown) =>
  eventColors[color as EventColor] ?? eventColors.primary;

const arrow = (path: string) => (
  <svg
    aria-hidden="true"
    width="25"
    height="24"
    viewBox="0 0 25 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="stroke-gray-700 dark:stroke-gray-400"
  >
    <path
      d={path}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const previousIcon = arrow("M16.0068 6L9.75684 12.25L16.0068 18.5");
export const nextIcon = arrow("M9.50684 19L15.7568 12.75L9.50684 6.5");

/**
 * The look of the calendar. FullCalendar 7 has no CSS class names of its own to
 * override: every part takes Tailwind classes through an option instead.
 */
export const calendarTheme: CalendarOptions = {
  // Toolbar
  toolbarClass:
    "flex flex-col items-center justify-between gap-4 p-6 sm:flex-row",
  toolbarSectionClass: "flex items-center gap-2.5",
  toolbarTitleClass: "text-lg font-medium text-gray-800 dark:text-white/90",
  buttonGroupClass: ({ hasSelection }) =>
    cn(
      "flex items-center",
      hasSelection ? "rounded-lg bg-gray-100 p-0.5 dark:bg-gray-900" : "gap-2",
    ),
  buttonClass: ({ isIconOnly, isSelected, isPrimary }) =>
    cn(
      "text-sm font-medium",
      focusRing,
      isPrimary
        ? "h-10 rounded-lg bg-brand-500 px-4 text-white hover:bg-brand-600"
        : isIconOnly
          ? `flex h-10 w-10 items-center justify-center rounded-lg border ${line} hover:bg-gray-50 dark:hover:bg-gray-900`
          : isSelected
            ? "rounded-md bg-white px-5 py-2 text-gray-900 dark:bg-gray-800 dark:text-white"
            : "rounded-md px-5 py-2 text-gray-500 hover:text-gray-700 dark:text-gray-400",
    ),

  // Header row with the names of the days
  tableHeaderClass: `border-t ${line} bg-gray-50 dark:bg-gray-900`,
  dayHeaderAlign: "start",
  dayHeaderClass: "border border-transparent",
  dayHeaderInnerClass: ({ inPopover }) =>
    cn(
      "text-sm font-medium text-gray-400",
      inPopover ? "py-3 ps-4 pe-10" : "px-5 py-4 uppercase",
    ),
  dayHeaderDividerClass: `border-b ${line}`,

  // Days
  dayRowClass: `border ${line}`,
  dayCellClass: `border ${line}`,
  dayCellInnerClass: ({ inPopover }) => (inPopover ? "p-2" : ""),
  dayCellTopInnerClass: ({ isOther }) =>
    cn(
      "px-5 pt-5 pb-3 text-sm font-medium",
      isOther
        ? "text-gray-400 dark:text-white/30"
        : "text-gray-700 dark:text-gray-400",
    ),
  highlightClass: "bg-brand-500/10",

  // Events
  eventDisplay: "block",
  eventClass: `rounded-lg ${focusRing}`,
  blockEventClass: ({ event }) => colorsOf(event.extendedProps.color).block,
  blockEventTitleClass: "text-sm font-normal text-gray-700",
  blockEventTimeClass: "text-sm font-normal text-gray-700",
  rowEventClass: ({ isStart, isEnd }) =>
    cn("mb-1", isStart && "ms-1 sm:ms-5", isEnd && "me-1 sm:me-2.5"),
  rowEventBeforeClass: ({ event }) =>
    cn(
      "my-2.5 ms-1 h-5 w-1 shrink-0 rounded-sm sm:ms-4",
      colorsOf(event.extendedProps.color).bar,
    ),
  rowEventInnerClass:
    "flex gap-1 py-2.5 ps-1 pe-1 max-sm:text-xs sm:ps-4 sm:pe-3",
  rowEventTitleClass: "overflow-hidden whitespace-nowrap max-sm:text-xs",
  columnEventClass: "mb-px ring ring-white dark:ring-gray-900",
  columnEventInnerClass: "flex flex-col p-2",

  // "+2 more"
  dayMaxEvents: 3,
  rowMoreLinkClass: `ms-1 me-1 mb-1 rounded-lg sm:ms-5 sm:me-2.5 ${focusRing}`,
  rowMoreLinkInnerClass:
    "px-2 py-1 text-xs font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400",
  popoverClass: `z-50 min-w-60 rounded-xl border ${line} bg-white shadow-theme-lg dark:bg-gray-dark`,
  popoverCloseClass: `absolute end-2 top-2 rounded-md p-1 text-gray-500 ${focusRing}`,

  // Week and day views
  allDayHeaderClass: "items-center justify-center",
  allDayHeaderInnerClass:
    "px-2 text-sm font-medium text-gray-500 dark:text-gray-400",
  allDayDividerClass: `border-b ${line}`,
  slotHeaderClass: `border ${line}`,
  slotHeaderInnerClass:
    "px-3 py-1.5 text-sm font-medium text-gray-500 dark:text-gray-400",
  slotHeaderDividerClass: `border-e ${line}`,
  slotLaneClass: `border ${line}`,
  dayLaneClass: ({ isToday }) =>
    cn(`border ${line}`, isToday && "bg-gray-100/60 dark:bg-white/[0.03]"),
  nowIndicatorLineClass: "border-t-2 border-error-500",

  views: {
    dayGrid: {
      dayCellClass: ({ isToday, inPopover }) =>
        cn(
          isToday &&
            !inPopover &&
            "before:absolute before:inset-2 before:rounded-sm before:bg-gray-100 dark:before:bg-white/[0.03]",
        ),
    },
    timeGrid: {
      dayCellTopClass: "min-h-2.5",
      dayCellBottomClass: "min-h-4",
    },
  },
};
