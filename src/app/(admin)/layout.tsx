import type { ReactNode } from "react";
import AppShell from "@/layout/AppShell";
import { getCurrentUser } from "@/lib/auth";

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  // TODO(auth): redirect to /signin when there is no session.
  const user = await getCurrentUser();

  return <AppShell user={user}>{children}</AppShell>;
}
