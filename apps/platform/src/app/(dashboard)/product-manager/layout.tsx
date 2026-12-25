import { DashboardShell } from "@/components/layout/dashboard-shell";

export default function ProductManagerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell role="product-manager">{children}</DashboardShell>;
}
