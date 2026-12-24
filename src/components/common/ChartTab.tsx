"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const periods = ["Monthly", "Quarterly", "Annually"] as const;
export type Period = (typeof periods)[number];

/** Segmented control. Load the data of the chosen period in `onChange`. */
export default function ChartTab({
  onChange,
}: {
  onChange?: (period: Period) => void;
}) {
  const [selected, setSelected] = useState<Period>("Monthly");

  return (
    <div className="flex items-center gap-0.5 rounded-lg bg-gray-100 p-0.5 dark:bg-gray-900">
      {periods.map((period) => (
        <button
          key={period}
          type="button"
          aria-pressed={selected === period}
          onClick={() => {
            setSelected(period);
            onChange?.(period);
          }}
          className={cn(
            "w-full rounded-md px-3 py-2 text-theme-sm font-medium hover:text-gray-900 dark:hover:text-white",
            selected === period
              ? "bg-white text-gray-900 shadow-theme-xs dark:bg-gray-800 dark:text-white"
              : "text-gray-500 dark:text-gray-400",
          )}
        >
          {period}
        </button>
      ))}
    </div>
  );
}
