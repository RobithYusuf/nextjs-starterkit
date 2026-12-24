import type { FC, SVGProps } from "react";
import {
  BoxCubeIcon,
  CalenderIcon,
  GridIcon,
  ListIcon,
  PageIcon,
  PieChartIcon,
  PlugInIcon,
  TableIcon,
  UserCircleIcon,
} from "@/icons";

export type NavLink = {
  name: string;
  path: string;
  /** Optional label shown next to the item, e.g. "new" or "pro". */
  badge?: string;
};

export type NavItem = {
  name: string;
  icon: FC<SVGProps<SVGSVGElement>>;
} & (
  { path: string; subItems?: never } | { path?: never; subItems: NavLink[] }
);

export type NavSection = {
  title: string;
  items: NavItem[];
};

/** The sidebar menu. The search box in the header uses the same list. */
export const navigation: NavSection[] = [
  {
    title: "Menu",
    items: [
      {
        name: "Dashboard",
        icon: GridIcon,
        subItems: [{ name: "Ecommerce", path: "/" }],
      },
      { name: "Calendar", icon: CalenderIcon, path: "/calendar" },
      { name: "User Profile", icon: UserCircleIcon, path: "/profile" },
      {
        name: "Forms",
        icon: ListIcon,
        subItems: [{ name: "Form Elements", path: "/form-elements" }],
      },
      {
        name: "Tables",
        icon: TableIcon,
        subItems: [{ name: "Basic Tables", path: "/basic-tables" }],
      },
      {
        name: "Pages",
        icon: PageIcon,
        subItems: [
          { name: "Blank Page", path: "/blank" },
          { name: "404 Error", path: "/error-404" },
        ],
      },
    ],
  },
  {
    title: "Others",
    items: [
      {
        name: "Charts",
        icon: PieChartIcon,
        subItems: [
          { name: "Line Chart", path: "/line-chart" },
          { name: "Bar Chart", path: "/bar-chart" },
        ],
      },
      {
        name: "UI Elements",
        icon: BoxCubeIcon,
        subItems: [
          { name: "Alerts", path: "/alerts" },
          { name: "Avatar", path: "/avatars" },
          { name: "Badge", path: "/badge" },
          { name: "Buttons", path: "/buttons" },
          { name: "Images", path: "/images" },
          { name: "Modals", path: "/modals" },
          { name: "Videos", path: "/videos" },
        ],
      },
      {
        name: "Authentication",
        icon: PlugInIcon,
        subItems: [
          { name: "Sign In", path: "/signin" },
          { name: "Sign Up", path: "/signup" },
          { name: "Reset Password", path: "/reset-password" },
        ],
      },
    ],
  },
];

export type SearchEntry = { name: string; path: string; group: string };

/** Flat list of every page in the menu. */
export function getSearchEntries(
  sections: NavSection[] = navigation,
): SearchEntry[] {
  return sections.flatMap((section) =>
    section.items.flatMap((item) =>
      item.subItems
        ? item.subItems.map(({ name, path }) => ({
            name,
            path,
            group: item.name,
          }))
        : [{ name: item.name, path: item.path, group: section.title }],
    ),
  );
}

/** Pages whose name or group contains every word of the query. */
export function searchPages(
  query: string,
  entries: SearchEntry[] = getSearchEntries(),
): SearchEntry[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return entries.filter(({ name, group }) => {
    const haystack = `${group} ${name}`.toLowerCase();
    return words.every((word) => haystack.includes(word));
  });
}
