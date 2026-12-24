import type { EventInput } from "@fullcalendar/react";
import { addDays, parseDateString, toDateString } from "@/lib/date";

export type EventColor = "danger" | "success" | "primary" | "warning";

export interface CalendarEvent {
  id: string;
  title: string;
  /** First day, `YYYY-MM-DD`. */
  start: string;
  /** Last day (included), `YYYY-MM-DD`. */
  end: string;
  color: EventColor;
}

/** Sample data. Replace it with events from your API or database. */
export function createDemoEvents(today: Date): CalendarEvent[] {
  const day = (offset: number) => toDateString(addDays(today, offset));
  return [
    {
      id: "1",
      title: "Event Conf.",
      start: day(0),
      end: day(0),
      color: "danger",
    },
    {
      id: "2",
      title: "Meeting",
      start: day(1),
      end: day(1),
      color: "success",
    },
    {
      id: "3",
      title: "Workshop",
      start: day(2),
      end: day(3),
      color: "primary",
    },
  ];
}

/** FullCalendar treats the end of an all-day event as exclusive. */
export function toEventInput({
  id,
  title,
  start,
  end,
  color,
}: CalendarEvent): EventInput {
  return {
    id,
    title,
    start,
    end: toDateString(addDays(parseDateString(end), 1)),
    allDay: true,
    extendedProps: { color },
  };
}

/** Convert a selected range (exclusive end) to its first and last day. */
export function toDayRange(start: Date, end: Date) {
  return {
    start: toDateString(start),
    end: toDateString(new Date(Math.max(end.getTime() - 1, start.getTime()))),
  };
}
