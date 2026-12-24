import { type ClassNameValue, extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge about the custom tokens declared in globals.css.
// Without this, `text-theme-sm` would be treated as a color and dropped when it
// is combined with e.g. `text-gray-500`.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "theme-xs",
        "theme-sm",
        "theme-xl",
        "title-sm",
        "title-md",
        "title-lg",
        "title-xl",
        "title-2xl",
      ],
      shadow: [
        "theme-xs",
        "theme-sm",
        "theme-md",
        "theme-lg",
        "theme-xl",
        "datepicker",
        "focus-ring",
        "tooltip",
      ],
    },
  },
});

/** Join class names; later Tailwind classes win over earlier conflicting ones. */
export function cn(...classes: ClassNameValue[]) {
  return twMerge(...classes);
}
