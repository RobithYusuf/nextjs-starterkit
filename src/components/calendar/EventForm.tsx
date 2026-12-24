"use client";

import {
  type ComponentProps,
  type ReactNode,
  type SubmitEvent,
  useId,
  useState,
} from "react";
import type { CalendarEvent, EventColor } from "@/components/calendar/events";
import Input from "@/components/form/input/InputField";
import Radio from "@/components/form/input/Radio";
import Label from "@/components/form/Label";
import Button from "@/components/ui/button/Button";
import { CalenderIcon } from "@/icons";

const colorOptions: { value: EventColor; label: string }[] = [
  { value: "danger", label: "Danger" },
  { value: "success", label: "Success" },
  { value: "primary", label: "Primary" },
  { value: "warning", label: "Warning" },
];

interface EventFormProps {
  /** Id for the heading, so the surrounding dialog can use it as its name. */
  titleId: string;
  initialEvent: CalendarEvent;
  isNew: boolean;
  onSave: (event: CalendarEvent) => void;
  onDelete: () => void;
  onCancel: () => void;
}

export default function EventForm({
  titleId,
  initialEvent,
  isNew,
  onSave,
  onDelete,
  onCancel,
}: EventFormProps) {
  const id = useId();
  const [event, setEvent] = useState(initialEvent);
  const update = (changes: Partial<CalendarEvent>) =>
    setEvent((prev) => ({ ...prev, ...changes }));

  const handleSubmit = (submitEvent: SubmitEvent<HTMLFormElement>) => {
    submitEvent.preventDefault();
    const title = event.title.trim();
    if (title) onSave({ ...event, title });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex custom-scrollbar flex-col overflow-y-auto px-2"
    >
      <h5
        id={titleId}
        className="mb-2 pr-12 text-theme-xl font-semibold text-gray-800 lg:text-2xl dark:text-white/90"
      >
        {isNew ? "Add Event" : "Edit Event"}
      </h5>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Plan your next big moment: schedule or edit an event to stay on track
      </p>

      <div className="mt-8 space-y-6">
        <Field id={`${id}-title`} label="Event Title">
          <Input
            id={`${id}-title`}
            required
            // Reject a title made of spaces only.
            pattern=".*\S.*"
            maxLength={120}
            value={event.title}
            onChange={(e) => update({ title: e.target.value })}
          />
        </Field>

        <fieldset>
          <legend className="mb-4 text-sm font-medium text-gray-700 dark:text-gray-400">
            Event Color
          </legend>
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            {colorOptions.map(({ value, label }) => (
              <Radio
                key={value}
                id={`${id}-${value}`}
                name={`${id}-color`}
                value={value}
                label={label}
                checked={event.color === value}
                onChange={() => update({ color: value })}
              />
            ))}
          </div>
        </fieldset>

        <Field id={`${id}-start`} label="Start Date">
          <DateInput
            id={`${id}-start`}
            required
            value={event.start}
            onChange={(e) => {
              const start = e.target.value;
              // Move the end along so the range never becomes negative.
              update({ start, end: event.end < start ? start : event.end });
            }}
          />
        </Field>

        <Field id={`${id}-end`} label="End Date">
          <DateInput
            id={`${id}-end`}
            required
            min={event.start}
            value={event.end}
            onChange={(e) => update({ end: e.target.value })}
          />
        </Field>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 sm:justify-end">
        {!isNew && (
          <Button
            size="sm"
            variant="outline"
            onClick={onDelete}
            className="w-full text-error-600 sm:mr-auto sm:w-auto dark:text-error-500"
          >
            Delete
          </Button>
        )}
        <Button
          size="sm"
          variant="outline"
          onClick={onCancel}
          className="w-full sm:w-auto"
        >
          Close
        </Button>
        <Button size="sm" type="submit" className="w-full sm:w-auto">
          {isNew ? "Add Event" : "Update Changes"}
        </Button>
      </div>
    </form>
  );
}

function DateInput(props: Omit<ComponentProps<typeof Input>, "type">) {
  return (
    <div className="relative">
      <Input {...props} type="date" />
      <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-gray-500 dark:text-gray-400">
        <CalenderIcon aria-hidden="true" className="size-6" />
      </span>
    </div>
  );
}

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  );
}
