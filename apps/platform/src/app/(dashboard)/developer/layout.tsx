import { DashboardShell } from "@/components/layout/dashboard-shell";

export default function DeveloperLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell role="developer">{children}</DashboardShell>;
}
