"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useState } from "react";
import Logo from "@/components/common/Logo";
import { navigation, type NavItem, type NavLink } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { useSidebar } from "@/context/SidebarContext";
import { ChevronDownIcon, HorizontaLDots } from "@/icons";
import { cn } from "@/lib/utils";

const hasPath = (item: NavItem, pathname: string) =>
  item.subItems?.some((subItem) => subItem.path === pathname) ?? false;

export default function AppSidebar() {
  const {
    isExpanded,
    isMobileOpen,
    isHovered,
    setIsHovered,
    closeMobileSidebar,
  } = useSidebar();
  const pathname = usePathname();

  // The submenu of the current page is open by default. A manual choice only
  // counts for the page it was made on, so navigating opens the right submenu.
  const [manual, setManual] = useState<{
    pathname: string;
    openItem: string | null;
  } | null>(null);
  const activeItem =
    navigation
      .flatMap((section) => section.items)
      .find((item) => hasPath(item, pathname))?.name ?? null;
  const openItem = manual?.pathname === pathname ? manual.openItem : activeItem;

  const toggleItem = (name: string) =>
    setManual({ pathname, openItem: openItem === name ? null : name });

  const showText = isExpanded || isHovered || isMobileOpen;

  return (
    <aside
      className={cn(
        "fixed top-0 left-0 z-50 mt-16 flex h-[calc(100dvh-4rem)] flex-col border-r border-gray-200 bg-white px-5 text-gray-900 transition-all duration-300 ease-in-out lg:visible lg:mt-0 lg:h-dvh lg:translate-x-0 dark:border-gray-800 dark:bg-gray-900",
        showText ? "w-[290px]" : "w-[90px]",
        // `invisible` keeps the links of a closed mobile menu out of the tab order.
        isMobileOpen ? "translate-x-0" : "invisible -translate-x-full",
      )}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={cn(
          "flex py-8",
          showText ? "justify-start" : "lg:justify-center",
        )}
      >
        <Link href="/" onClick={closeMobileSidebar}>
          {showText ? (
            <Logo />
          ) : (
            <Image
              src={siteConfig.logo.icon}
              alt={siteConfig.name}
              width={32}
              height={32}
            />
          )}
        </Link>
      </div>
      <div className="no-scrollbar flex flex-col overflow-y-auto duration-300 ease-linear">
        <nav aria-label="Main" className="mb-6 flex flex-col gap-4">
          {navigation.map((section) => (
            <div key={section.title}>
              <h2
                className={cn(
                  "mb-4 flex text-xs leading-[20px] text-gray-400 uppercase",
                  showText ? "justify-start" : "lg:justify-center",
                )}
              >
                {showText ? (
                  section.title
                ) : (
                  <HorizontaLDots aria-label={section.title} />
                )}
              </h2>
              <ul className="flex flex-col gap-4">
                {section.items.map((item) => (
                  <li key={item.name}>
                    {item.subItems ? (
                      <Submenu
                        item={item}
                        pathname={pathname}
                        isOpen={openItem === item.name}
                        onToggle={() => toggleItem(item.name)}
                        onNavigate={closeMobileSidebar}
                        showText={showText}
                      />
                    ) : (
                      <Link
                        href={item.path}
                        onClick={closeMobileSidebar}
                        aria-current={
                          pathname === item.path ? "page" : undefined
                        }
                        className={cn(
                          "group menu-item",
                          pathname === item.path
                            ? "menu-item-active"
                            : "menu-item-inactive",
                          !showText && "lg:justify-center",
                        )}
                      >
                        <ItemLabel
                          item={item}
                          isActive={pathname === item.path}
                          showText={showText}
                        />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
}

function ItemLabel({
  item,
  isActive,
  showText,
}: {
  item: NavItem;
  isActive: boolean;
  showText: boolean;
}) {
  const Icon = item.icon;
  return (
    <>
      <span
        className={
          isActive ? "menu-item-icon-active" : "menu-item-icon-inactive"
        }
      >
        <Icon aria-hidden="true" />
      </span>
      <span className={showText ? undefined : "sr-only"}>{item.name}</span>
    </>
  );
}

function Submenu({
  item,
  pathname,
  isOpen,
  onToggle,
  onNavigate,
  showText,
}: {
  item: NavItem & { subItems: NavLink[] };
  pathname: string;
  isOpen: boolean;
  onToggle: () => void;
  onNavigate: () => void;
  showText: boolean;
}) {
  const id = useId();
  const isVisible = isOpen && showText;

  return (
    <>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isVisible}
        aria-controls={id}
        className={cn(
          "group menu-item",
          isOpen ? "menu-item-active" : "menu-item-inactive",
          showText ? "lg:justify-start" : "lg:justify-center",
        )}
      >
        <ItemLabel item={item} isActive={isOpen} showText={showText} />
        {showText && (
          <ChevronDownIcon
            aria-hidden="true"
            className={cn(
              "ml-auto h-5 w-5 transition-transform duration-200",
              isOpen && "rotate-180 text-brand-500",
            )}
          />
        )}
      </button>
      <div
        id={id}
        inert={!isVisible}
        className={cn(
          "grid transition-[grid-template-rows] duration-300",
          isVisible ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <ul className="mt-2 ml-9 space-y-1">
            {item.subItems.map((subItem) => {
              const isActive = subItem.path === pathname;
              return (
                <li key={subItem.path}>
                  <Link
                    href={subItem.path}
                    onClick={onNavigate}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "group menu-dropdown-item",
                      isActive
                        ? "menu-dropdown-item-active"
                        : "menu-dropdown-item-inactive",
                    )}
                  >
                    {subItem.name}
                    {subItem.badge && (
                      <span
                        className={cn(
                          "ml-auto menu-dropdown-badge",
                          isActive
                            ? "menu-dropdown-badge-active"
                            : "menu-dropdown-badge-inactive",
                        )}
                      >
                        {subItem.badge}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}
