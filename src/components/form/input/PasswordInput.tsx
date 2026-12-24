"use client";

import { type ComponentProps, useState } from "react";
import Input from "@/components/form/input/InputField";
import { EyeCloseIcon, EyeIcon } from "@/icons";
import { cn } from "@/lib/utils";

/** Password field with a button to show or hide what was typed. */
export default function PasswordInput({
  className,
  ...props
}: Omit<ComponentProps<typeof Input>, "type">) {
  const [isVisible, setIsVisible] = useState(false);
  const Icon = isVisible ? EyeIcon : EyeCloseIcon;

  return (
    <div className="relative">
      <Input
        {...props}
        type={isVisible ? "text" : "password"}
        className={cn("pr-12", className)}
      />
      <button
        type="button"
        onClick={() => setIsVisible((prev) => !prev)}
        aria-label={isVisible ? "Hide password" : "Show password"}
        className="absolute top-0 right-0 z-1 flex h-11 w-12 items-center justify-center rounded-lg"
      >
        <Icon aria-hidden="true" className="fill-gray-500 dark:fill-gray-400" />
      </button>
    </div>
  );
}
