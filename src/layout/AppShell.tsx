"use client";

import type { ReactNode } from "react";
import { SidebarProvider, useSidebar } from "@/context/SidebarContext";
import AppHeader from "@/layout/AppHeader";
import AppSidebar from "@/layout/AppSidebar";
import Backdrop from "@/layout/Backdrop";
import type { User } from "@/lib/auth";
import { cn } from "@/lib/utils";

type AppShellProps = { user: User; children: ReactNode };

function Shell({ user, children }: AppShellProps) {
  const { isExpanded, isHovered } = useSidebar();

  return (
    <div className="min-h-screen xl:flex">
      <AppSidebar />
      <Backdrop />
      <div
        className={cn(
          "min-w-0 flex-1 transition-all duration-300 ease-in-out",
          isExpanded || isHovered ? "lg:ml-[290px]" : "lg:ml-[90px]",
        )}
      >
        <AppHeader user={user} />
        <main className="mx-auto max-w-(--breakpoint-2xl) p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

/** Sidebar, header and content area shared by every admin page. */
export default function AppShell(props: AppShellProps) {
  return (
    <SidebarProvider>
      <Shell {...props} />
    </SidebarProvider>
  );
}
