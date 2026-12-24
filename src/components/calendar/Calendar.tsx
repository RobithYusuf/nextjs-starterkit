"use client";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import interactionPlugin from "@fullcalendar/react/interaction";
import timeGridPlugin from "@fullcalendar/react/timegrid";
import { useId, useState } from "react";
import {
  calendarTheme,
  nextIcon,
  previousIcon,
} from "@/components/calendar/calendarTheme";
import EventForm from "@/components/calendar/EventForm";
import {
  type CalendarEvent,
  createDemoEvents,
  toDayRange,
  toEventInput,
} from "@/components/calendar/events";
import { Modal } from "@/components/ui/modal";
import { toDateString } from "@/lib/date";
import "@fullcalendar/react/skeleton.css";

const plugins = [dayGridPlugin, timeGridPlugin, interactionPlugin];

export default function Calendar() {
  const titleId = useId();
  const [events, setEvents] = useState(() => createDemoEvents(new Date()));
  // The event in the form: a copy of an existing one, or a new one.
  const [draft, setDraft] = useState<CalendarEvent | null>(null);
  const isNew = !events.some((event) => event.id === draft?.id);

  const closeForm = () => setDraft(null);

  const startNewEvent = (range: { start: string; end: string }) =>
    setDraft({
      id: Date.now().toString(),
      title: "",
      color: "primary",
      ...range,
    });

  // TODO: persist the changes (e.g. with a server action) in these handlers.
  const saveEvent = (saved: CalendarEvent) => {
    setEvents((prev) =>
      prev.some((event) => event.id === saved.id)
        ? prev.map((event) => (event.id === saved.id ? saved : event))
        : [...prev, saved],
    );
    closeForm();
  };

  const deleteEvent = () => {
    setEvents((prev) => prev.filter((event) => event.id !== draft?.id));
    closeForm();
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
      <FullCalendar
        {...calendarTheme}
        plugins={plugins}
        initialView="dayGridMonth"
        height="auto"
        headerToolbar={{
          start: "prev,next newEvent",
          center: "title",
          end: "dayGridMonth,timeGridWeek,timeGridDay",
        }}
        buttons={{
          prev: { iconContent: previousIcon },
          next: { iconContent: nextIcon },
          // Not "addEvent": FullCalendar also calls its API method of that name.
          newEvent: {
            text: "Add Event +",
            isPrimary: true,
            click: () => {
              const today = toDateString(new Date());
              startNewEvent({ start: today, end: today });
            },
          },
        }}
        events={events.map(toEventInput)}
        selectable
        select={({ start, end }) => startNewEvent(toDayRange(start, end))}
        eventClick={({ event }) =>
          setDraft(events.find(({ id }) => id === event.id) ?? null)
        }
      />

      <Modal
        isOpen={draft !== null}
        onClose={closeForm}
        aria-labelledby={titleId}
        className="max-w-[700px] p-6 lg:p-10"
      >
        {draft && (
          <EventForm
            titleId={titleId}
            initialEvent={draft}
            isNew={isNew}
            onSave={saveEvent}
            onDelete={deleteEvent}
            onCancel={closeForm}
          />
        )}
      </Modal>
    </div>
  );
}
