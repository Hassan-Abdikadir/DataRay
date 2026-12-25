import { RoleSectionView } from "@/components/dashboard/role-section-view";

export default function FinanceOverviewPage() {
  return (
    <RoleSectionView
      role="finance"
      title="Financial Operations Overview"
      description="Manage chart of accounts, general ledger, revenue, expenses, invoices, subscriptions, and financial reports."
      actionLabel="Create Invoice"
      actionHref="/finance/invoices/create"
      kpis={[
        { title: "Monthly Revenue", value: "—", hint: "Connect Finance API", accent: "highlight" },
        { title: "Total Expenses", value: "—", hint: "Connect Finance API" },
        { title: "Net Profit", value: "—", hint: "Connect Finance API", accent: "lime" },
        { title: "Outstanding Invoices", value: "—", hint: "Connect Billing" },
      ]}
    />
  );
}
