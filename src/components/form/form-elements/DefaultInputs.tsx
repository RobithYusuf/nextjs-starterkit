"use client";
import ComponentCard from "@/components/common/ComponentCard";
import Label from "@/components/form/Label";
import PasswordInput from "@/components/form/input/PasswordInput";
import Input from "@/components/form/input/InputField";
import Select from "@/components/form/Select";
import { ChevronDownIcon, TimeIcon } from "@/icons";
import DatePicker from "@/components/form/date-picker";

export default function DefaultInputs() {
  const options = [
    { value: "marketing", label: "Marketing" },
    { value: "template", label: "Template" },
    { value: "development", label: "Development" },
  ];
  return (
    <ComponentCard title="Default Inputs">
      <div className="space-y-6">
        <div>
          <Label htmlFor="text-input">Input</Label>
          <Input id="text-input" type="text" />
        </div>
        <div>
          <Label htmlFor="placeholder-input">Input with Placeholder</Label>
          <Input
            id="placeholder-input"
            type="text"
            placeholder="info@gmail.com"
          />
        </div>
        <div>
          <Label htmlFor="select-input">Select Input</Label>
          <div className="relative">
            <Select
              id="select-input"
              options={options}
              placeholder="Select an option"
            />
            <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-gray-500 dark:text-gray-400">
              <ChevronDownIcon />
            </span>
          </div>
        </div>
        <div>
          <Label htmlFor="password-input">Password Input</Label>
          <PasswordInput
            id="password-input"
            placeholder="Enter your password"
            autoComplete="off"
          />
        </div>

        <div>
          <DatePicker
            id="date-picker"
            label="Date Picker Input"
            placeholder="Select a date"
          />
        </div>

        <div>
          <Label htmlFor="tm">Time Picker Input</Label>
          <div className="relative">
            <Input type="time" id="tm" name="tm" />
            <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-gray-500 dark:text-gray-400">
              <TimeIcon />
            </span>
          </div>
        </div>
        <div>
          <Label htmlFor="card-number">Input with Payment</Label>
          <div className="relative">
            <Input
              id="card-number"
              type="text"
              inputMode="numeric"
              placeholder="Card number"
              className="pl-[62px]"
            />
            <span className="absolute top-1/2 left-0 flex h-11 w-[46px] -translate-y-1/2 items-center justify-center border-r border-gray-200 dark:border-gray-800">
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="6.25" cy="10" r="5.625" fill="#E80B26" />
                <circle cx="13.75" cy="10" r="5.625" fill="#F59D31" />
                <path
                  d="M10 14.1924C11.1508 13.1625 11.875 11.6657 11.875 9.99979C11.875 8.33383 11.1508 6.8371 10 5.80713C8.84918 6.8371 8.125 8.33383 8.125 9.99979C8.125 11.6657 8.84918 13.1625 10 14.1924Z"
                  fill="#FC6020"
                />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </ComponentCard>
  );
}
