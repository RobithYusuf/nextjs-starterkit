"use client";
import ComponentCard from "@/components/common/ComponentCard";
import Label from "@/components/form/Label";
import Input from "@/components/form/input/InputField";
import { EnvelopeIcon } from "@/icons";
import PhoneInput from "@/components/form/group-input/PhoneInput";

export default function InputGroup() {
  const countries = [
    { code: "US", label: "+1" },
    { code: "GB", label: "+44" },
    { code: "CA", label: "+1" },
    { code: "AU", label: "+61" },
  ];
  return (
    <ComponentCard title="Input Group">
      <div className="space-y-6">
        <div>
          <Label htmlFor="group-email">Email</Label>
          <div className="relative">
            <Input
              id="group-email"
              placeholder="info@gmail.com"
              type="email"
              className="pl-[62px]"
            />
            <span className="absolute top-1/2 left-0 -translate-y-1/2 border-r border-gray-200 px-3.5 py-3 text-gray-500 dark:border-gray-800 dark:text-gray-400">
              <EnvelopeIcon />
            </span>
          </div>
        </div>
        <div>
          <Label htmlFor="phone-start">Phone</Label>
          <PhoneInput
            id="phone-start"
            selectPosition="start"
            countries={countries}
            placeholder="+1 (555) 000-0000"
          />
        </div>
        <div>
          <Label htmlFor="phone-end">Phone</Label>
          <PhoneInput
            id="phone-end"
            selectPosition="end"
            countries={countries}
            placeholder="+1 (555) 000-0000"
          />
        </div>
      </div>
    </ComponentCard>
  );
}
