import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface DropdownItemProps {
  /** Renders a link when set, a button otherwise. */
  href?: string;
  onClick?: () => void;
  /** Called after `onClick`; use it to close the dropdown. */
  onItemClick?: () => void;
  className?: string;
  children: ReactNode;
}

export function DropdownItem({
  href,
  onClick,
  onItemClick,
  className,
  children,
}: DropdownItemProps) {
  const classes = cn(
    "block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900",
    className,
  );

  const handleClick = () => {
    onClick?.();
    onItemClick?.();
  };

  if (href) {
    return (
      <Link href={href} className={classes} onClick={handleClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} onClick={handleClick}>
      {children}
    </button>
  );
}
