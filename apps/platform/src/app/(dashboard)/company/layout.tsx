import { DashboardShell } from "@/components/layout/dashboard-shell";

export default function CompanyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell role="company">{children}</DashboardShell>;
}
