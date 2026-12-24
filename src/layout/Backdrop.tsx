"use client";

import { useSidebar } from "@/context/SidebarContext";

export default function Backdrop() {
  const { isMobileOpen, closeMobileSidebar } = useSidebar();

  if (!isMobileOpen) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-40 bg-gray-900/50 lg:hidden"
      onClick={closeMobileSidebar}
    />
  );
}
