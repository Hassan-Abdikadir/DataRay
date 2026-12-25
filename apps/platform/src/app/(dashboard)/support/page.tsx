import { RoleSectionView } from "@/components/dashboard/role-section-view";

export default function SupportOverviewPage() {
  return (
    <RoleSectionView
      role="support"
      title="Customer Support Operations"
      description="Manage customer tickets, shared inbox conversations, escalations, and knowledge base articles."
      actionLabel="View Open Tickets"
      actionHref="/support/tickets/open"
      kpis={[
        { title: "Open Tickets", value: "—", hint: "Connect Support API", accent: "highlight" },
        { title: "Pending Tickets", value: "—", hint: "Waiting for Customer" },
        { title: "Urgent Tickets", value: "—", hint: "Priority Queue" },
        { title: "Resolved Tickets", value: "—", hint: "SLA Tracking" },
      ]}
    />
  );
}
