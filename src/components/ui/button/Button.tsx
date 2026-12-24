import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

const sizeClasses = {
  sm: "px-4 py-3 text-sm",
  md: "px-5 py-3.5 text-sm",
};

const variantClasses = {
  primary:
    "bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600 disabled:bg-brand-300",
  outline:
    "bg-white text-gray-700 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-400 dark:ring-gray-700 dark:hover:bg-white/[0.03] dark:hover:text-gray-300",
};

interface ButtonProps extends ComponentPropsWithRef<"button"> {
  size?: keyof typeof sizeClasses;
  variant?: keyof typeof variantClasses;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
}

/** Accepts every native button prop. Use `type="submit"` to submit a form. */
export default function Button({
  children,
  size = "md",
  variant = "primary",
  startIcon,
  endIcon,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition disabled:cursor-not-allowed disabled:opacity-50",
        sizeClasses[size],
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {startIcon && <span className="flex items-center">{startIcon}</span>}
      {children}
      {endIcon && <span className="flex items-center">{endIcon}</span>}
    </button>
  );
}
