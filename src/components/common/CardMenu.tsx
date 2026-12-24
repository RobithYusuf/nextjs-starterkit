"use client";

import { useState } from "react";
import { Dropdown } from "@/components/ui/dropdown/Dropdown";
import { DropdownItem } from "@/components/ui/dropdown/DropdownItem";
import { MoreDotIcon } from "@/icons";

interface CardMenuProps {
  items: { label: string; onClick?: () => void; href?: string }[];
}

/** The "⋮" menu in the corner of a card. */
export default function CardMenu({ items }: CardMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="More options"
        aria-expanded={isOpen}
      >
        <MoreDotIcon
          aria-hidden="true"
          className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
        />
      </button>
      <Dropdown isOpen={isOpen} onClose={close} className="w-40 p-2">
        {items.map(({ label, onClick, href }) => (
          <DropdownItem
            key={label}
            href={href}
            onClick={onClick}
            onItemClick={close}
            className="rounded-lg text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
          >
            {label}
          </DropdownItem>
        ))}
      </Dropdown>
    </div>
  );
}
