"use client";

import { useState } from "react";
import ComponentCard from "@/components/common/ComponentCard";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";

const emailPattern = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

export default function InputStates() {
  const [email, setEmail] = useState("");
  // Do not show a result before anything was typed.
  const isValid = email !== "" && emailPattern.test(email);
  const isInvalid = email !== "" && !isValid;

  return (
    <ComponentCard
      title="Input States"
      desc="Validation styles for error, success and disabled states on form controls."
    >
      <div className="space-y-5 sm:space-y-6">
        <div>
          <Label htmlFor="validated-email">Validated while typing</Label>
          <Input
            id="validated-email"
            type="email"
            value={email}
            error={isInvalid}
            success={isValid}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            hint={
              isInvalid
                ? "This is an invalid email address."
                : isValid
                  ? "Valid email!"
                  : undefined
            }
          />
        </div>
        <div>
          <Label htmlFor="error-email">Error</Label>
          <Input
            id="error-email"
            type="email"
            defaultValue="info@example"
            error
            hint="This is an invalid email address."
          />
        </div>
        <div>
          <Label htmlFor="success-email">Success</Label>
          <Input
            id="success-email"
            type="email"
            defaultValue="info@example.com"
            success
            hint="Valid email!"
          />
        </div>
        <div>
          <Label htmlFor="disabled-email">Disabled</Label>
          <Input
            id="disabled-email"
            type="email"
            defaultValue="disabled@example.com"
            disabled
            hint="This field is disabled."
          />
        </div>
      </div>
    </ComponentCard>
  );
}
