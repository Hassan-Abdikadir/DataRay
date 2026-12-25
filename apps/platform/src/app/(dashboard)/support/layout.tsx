import { DashboardShell } from "@/components/layout/dashboard-shell";

export default function SupportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell role="support">{children}</DashboardShell>;
}
