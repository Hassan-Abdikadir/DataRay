import { RoleSectionView } from "@/components/dashboard/role-section-view";

export default function CustomerOverviewPage() {
  return (
    <RoleSectionView
      role="customer"
      title="Customer & Organization Portal"
      description="Manage your organization members, subscribed DataRay products, billing invoices, API keys, and support tickets."
      actionLabel="Create Support Ticket"
      actionHref="/customer/support/create"
      kpis={[
        { title: "My Products", value: "—", hint: "Organization Scoped", accent: "highlight" },
        { title: "Active Subscriptions", value: "—", hint: "Connect Billing" },
        { title: "Pending Invoices", value: "—", hint: "Connect Billing" },
        { title: "Open Tickets", value: "—", hint: "Support Center" },
      ]}
    />
  );
}
