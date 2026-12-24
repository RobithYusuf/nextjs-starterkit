/**
 * Everything you usually change first when starting a new project.
 * Values that differ per environment come from `.env` (see `.env.example`).
 */
export const siteConfig = {
  name: process.env.NEXT_PUBLIC_APP_NAME || "TailAdmin",
  description:
    process.env.NEXT_PUBLIC_APP_DESCRIPTION ||
    "Free and Open-Source Tailwind CSS Admin Dashboard Template",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  /** Theme for visitors who have not picked one: "light", "dark" or "system". */
  defaultTheme: "light" as "light" | "dark" | "system",
  /** Files in `public/`. Replace them to rebrand the template. */
  logo: {
    light: "/images/logo/logo.svg",
    dark: "/images/logo/logo-dark.svg",
    icon: "/images/logo/logo-icon.svg",
    auth: "/images/logo/auth-logo.svg",
  },
};
