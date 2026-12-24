import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Calendar from "@/components/calendar/Calendar";
import {
  createDemoEvents,
  toDayRange,
  toEventInput,
} from "@/components/calendar/events";
import { toDateString } from "@/lib/date";

describe("calendar dates", () => {
  it("creates the demo events on the local day", () => {
    const [today] = createDemoEvents(new Date(2026, 0, 1, 2));
    expect(today.start).toBe("2026-01-01");
  });

  it("shows the last day of an event as part of it", () => {
    const input = toEventInput({
      id: "1",
      title: "Trip",
      start: "2026-01-30",
      end: "2026-01-31",
      color: "primary",
    });
    expect(input.end).toBe("2026-02-01");
  });

  it("turns a selection into its first and last day", () => {
    expect(toDayRange(new Date(2026, 0, 5), new Date(2026, 0, 8))).toEqual({
      start: "2026-01-05",
      end: "2026-01-07",
    });
    // A selection of hours in the week view.
    expect(
      toDayRange(new Date(2026, 0, 5, 9), new Date(2026, 0, 5, 10)),
    ).toEqual({ start: "2026-01-05", end: "2026-01-05" });
  });
});

describe("Calendar", () => {
  it("adds, edits and deletes an event", async () => {
    const user = userEvent.setup();
    render(<Calendar />);

    await user.click(screen.getByRole("button", { name: /Add Event/ }));
    let dialog = within(screen.getByRole("dialog", { name: "Add Event" }));
    const today = toDateString(new Date());
    expect(dialog.getByLabelText("Start Date")).toHaveValue(today);
    expect(dialog.getByLabelText("End Date")).toHaveValue(today);

    // Spaces only are not a title.
    await user.type(dialog.getByLabelText("Event Title"), "  ");
    await user.click(dialog.getByRole("button", { name: "Add Event" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await user.type(dialog.getByLabelText("Event Title"), "Launch");
    await user.click(dialog.getByRole("button", { name: "Add Event" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(screen.getByText("Launch"));
    dialog = within(screen.getByRole("dialog", { name: "Edit Event" }));
    expect(dialog.getByLabelText("Event Title")).toHaveValue("Launch");
    await user.clear(dialog.getByLabelText("Event Title"));
    await user.type(dialog.getByLabelText("Event Title"), "Release");
    await user.click(dialog.getByRole("button", { name: "Update Changes" }));
    expect(screen.queryByText("Launch")).not.toBeInTheDocument();

    await user.click(screen.getByText("Release"));
    await user.click(screen.getByRole("button", { name: "Delete" }));
    expect(screen.queryByText("Release")).not.toBeInTheDocument();
  });

  it("starts with an empty form after an event was opened", async () => {
    const user = userEvent.setup();
    render(<Calendar />);
    await user.click(screen.getByText("Event Conf."));
    await user.click(screen.getAllByRole("button", { name: "Close" })[0]);
    await user.click(screen.getByRole("button", { name: /Add Event/ }));
    expect(screen.getByLabelText("Event Title")).toHaveValue("");
  });

  it("moves the end date along with the start date", async () => {
    const user = userEvent.setup();
    render(<Calendar />);
    await user.click(screen.getByRole("button", { name: /Add Event/ }));
    fireEvent.change(screen.getByLabelText("Start Date"), {
      target: { value: "2099-05-10" },
    });
    expect(screen.getByLabelText("End Date")).toHaveValue("2099-05-10");
  });
});
