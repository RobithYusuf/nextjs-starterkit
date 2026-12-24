import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";

export default function Label({
  className,
  ...props
}: ComponentPropsWithRef<"label">) {
  return (
    <label
      className={cn(
        "mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400",
        className,
      )}
      {...props}
    />
  );
}
