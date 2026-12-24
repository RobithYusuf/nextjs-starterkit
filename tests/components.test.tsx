import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import RecentOrders from "@/components/ecommerce/RecentOrders";
import PhoneInput from "@/components/form/group-input/PhoneInput";
import Input from "@/components/form/input/InputField";
import PasswordInput from "@/components/form/input/PasswordInput";
import MultiSelect from "@/components/form/MultiSelect";
import Switch from "@/components/form/switch/Switch";
import Button from "@/components/ui/button/Button";
import { Dropdown } from "@/components/ui/dropdown/Dropdown";
import { Modal } from "@/components/ui/modal";

describe("Button", () => {
  it("does not submit a form unless asked to", async () => {
    const onSubmit = vi.fn((event: { preventDefault: () => void }) =>
      event.preventDefault(),
    );
    render(
      <form onSubmit={onSubmit}>
        <Button>Cancel</Button>
        <Button type="submit">Save</Button>
      </form>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onSubmit).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onSubmit).toHaveBeenCalledOnce();
  });
});

describe("Input", () => {
  it("connects its hint and error state for screen readers", () => {
    render(<Input aria-label="Email" error hint="Invalid address" />);
    const input = screen.getByRole("textbox", { name: "Email" });
    expect(input).toBeInvalid();
    expect(input).toHaveAccessibleDescription("Invalid address");
  });

  it("can be controlled", async () => {
    function Upper() {
      const [value, setValue] = useState("");
      return (
        <Input
          aria-label="Code"
          value={value}
          onChange={(event) => setValue(event.target.value.toUpperCase())}
        />
      );
    }
    render(<Upper />);
    await userEvent.type(screen.getByLabelText("Code"), "abc");
    expect(screen.getByLabelText("Code")).toHaveValue("ABC");
  });
});

describe("PasswordInput", () => {
  it("shows and hides the password", async () => {
    render(<PasswordInput aria-label="Secret" />);
    const input = screen.getByLabelText("Secret");
    expect(input).toHaveAttribute("type", "password");
    await userEvent.click(
      screen.getByRole("button", { name: "Show password" }),
    );
    expect(input).toHaveAttribute("type", "text");
  });
});

describe("Switch", () => {
  it("reports its new state", async () => {
    const onChange = vi.fn();
    render(<Switch label="Alerts" onChange={onChange} />);
    const control = screen.getByRole("switch", { name: "Alerts" });
    await userEvent.click(control);
    expect(control).toBeChecked();
    expect(onChange).toHaveBeenCalledWith(true);
  });
});

describe("PhoneInput", () => {
  it("keeps the typed number when the country changes", async () => {
    render(
      <PhoneInput
        aria-label="Phone"
        countries={[
          { code: "US", label: "+1" },
          { code: "ID", label: "+62" },
        ]}
      />,
    );
    const input = screen.getByLabelText("Phone");
    await userEvent.type(input, "555");
    await userEvent.selectOptions(screen.getByLabelText("Country"), "ID");
    expect(input).toHaveValue("+62555");
  });
});

describe("MultiSelect", () => {
  const options = [
    { value: "a", text: "Apple" },
    { value: "b", text: "Banana" },
  ];

  it("works with the keyboard and submits its values", async () => {
    const onChange = vi.fn();
    const { container } = render(
      <form>
        <MultiSelect
          label="Fruit"
          name="fruit"
          options={options}
          defaultSelected={["a"]}
          onChange={onChange}
        />
      </form>,
    );
    screen.getByRole("combobox", { name: "Fruit" }).focus();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{Enter}");
    expect(onChange).toHaveBeenCalledWith(["a", "b"]);
    const data = new FormData(container.querySelector("form")!);
    expect(data.getAll("fruit")).toEqual(["a", "b"]);

    await userEvent.keyboard("{Escape}");
    expect(screen.getByRole("combobox")).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  it("removes a value with its own button", async () => {
    const onChange = vi.fn();
    render(
      <MultiSelect
        label="Fruit"
        options={options}
        defaultSelected={["a", "b"]}
        onChange={onChange}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Remove Apple" }));
    expect(onChange).toHaveBeenCalledWith(["b"]);
  });
});

describe("Dropdown", () => {
  function Example() {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <div>
          <button
            aria-expanded={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            Toggle
          </button>
          <Dropdown isOpen={isOpen} onClose={() => setIsOpen(false)}>
            Content
          </Dropdown>
        </div>
        <p>Outside</p>
      </>
    );
  }

  it("closes from its button, an outside click and Escape", async () => {
    const user = userEvent.setup();
    render(<Example />);
    const toggle = screen.getByRole("button", { name: "Toggle" });

    await user.click(toggle);
    expect(screen.getByText("Content")).toBeInTheDocument();
    await user.click(toggle);
    expect(screen.queryByText("Content")).not.toBeInTheDocument();

    await user.click(toggle);
    await user.click(screen.getByText("Outside"));
    expect(screen.queryByText("Content")).not.toBeInTheDocument();

    await user.click(toggle);
    await user.keyboard("{Escape}");
    expect(screen.queryByText("Content")).not.toBeInTheDocument();
    expect(toggle).toHaveFocus();
  });
});

describe("Modal", () => {
  it("locks scrolling while open and closes on request", async () => {
    const onClose = vi.fn();
    const { rerender } = render(
      <Modal isOpen onClose={onClose} aria-label="Example">
        Body
      </Modal>,
    );
    const dialog = screen.getByRole("dialog", { name: "Example" });
    expect(document.body.style.overflow).toBe("hidden");

    await userEvent.click(
      within(dialog).getByRole("button", { name: "Close" }),
    );
    expect(onClose).toHaveBeenCalledTimes(1);

    // What browsers fire when Escape is pressed.
    fireEvent(dialog, new Event("cancel", { cancelable: true }));
    expect(onClose).toHaveBeenCalledTimes(2);

    rerender(
      <Modal isOpen={false} onClose={onClose} aria-label="Example">
        Body
      </Modal>,
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe("");
  });

  it("stays open when a file input inside it is cancelled", () => {
    const onClose = vi.fn();
    render(
      <Modal isOpen onClose={onClose} aria-label="Upload">
        <input type="file" aria-label="File" />
      </Modal>,
    );
    fireEvent(
      screen.getByLabelText("File"),
      new Event("cancel", { bubbles: true }),
    );
    expect(onClose).not.toHaveBeenCalled();
  });
});

describe("RecentOrders", () => {
  it("shows every value under its own column", () => {
    render(<RecentOrders />);
    const table = screen.getByRole("table");
    const headers = within(table)
      .getAllByRole("columnheader")
      .map((header) => header.textContent);
    const row = within(table).getAllByRole("row")[1];
    const cells = within(row).getAllByRole("cell");
    expect(cells[headers.indexOf("Category")]).toHaveTextContent("Laptop");
    expect(cells[headers.indexOf("Price")]).toHaveTextContent("$2399.00");
  });
});
