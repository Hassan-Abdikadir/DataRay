import Link from "next/link";
import { KpiCard } from "@/components/widgets/kpi-card";
import { DataTable } from "@/components/tables/data-table";
import { OwnerAnalyticsChart } from "@/components/charts/owner-analytics-chart";

const ownerKpis = [
  { title: "Total Products", value: "7", hint: "DataRay Portfolio", accent: "highlight" as const },
  { title: "Live Products", value: "6", hint: "1 in Beta (DataRay)", accent: "lime" as const },
  { title: "Active Employees", value: "—", hint: "Connect Core HR" },
  { title: "Total Organizations", value: "—", hint: "Connect Core Orgs" },
  { title: "Monthly Revenue", value: "—", hint: "Connect Finance Engine" },
  { title: "Net Profit", value: "—", hint: "Connect Finance Engine" },
  { title: "Active Subscriptions", value: "—", hint: "Connect Subscriptions" },
  { title: "Pending Invoices", value: "—", hint: "Connect Billing" },
];

const productRows = [
  { name: "SomBill ERP", category: "ERP & Billing", status: "Live", owner: "Product Team" },
  { name: "SecureScan", category: "Cybersecurity", status: "Live", owner: "Security Team" },
  { name: "SmartQueue", category: "Operations", status: "Live", owner: "Product Team" },
  { name: "SmartLedger", category: "Accounting", status: "Live", owner: "Finance Tech" },
  { name: "MaamulHR", category: "Human Resources", status: "Live", owner: "HR Tech" },
  { name: "DataRay", category: "Core Platform", status: "Beta", owner: "Core Engineering" },
  { name: "FullStack Academy", category: "Education", status: "Live", owner: "Academy" },
];

export default function OwnerOverviewPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent">
            01 · Founder / Owner Global Control
          </span>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">
            Executive Overview
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Unified command center for DataRay Technologies products,
            organizations, teams, finance, and security.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/owner/products/create"
            className="inline-flex h-9 items-center rounded-lg bg-primary px-4 text-xs font-medium text-primary-foreground hover:opacity-90"
          >
            + Create Product
          </Link>
          <Link
            href="/owner/ai"
            className="inline-flex h-9 items-center rounded-lg border border-border bg-surface px-4 text-xs font-medium text-foreground hover:border-highlight/50"
          >
            DataRay AI
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ownerKpis.map((kpi) => (
          <KpiCard key={kpi.title} {...kpi} />
        ))}
      </div>

      <OwnerAnalyticsChart />

      <DataTable
        title="DataRay Product Registry"
        columns={[
          { key: "name", header: "Product" },
          { key: "category", header: "Category" },
          { key: "status", header: "Status" },
          { key: "owner", header: "Owner" },
        ]}
        rows={productRows}
      />
    </div>
  );
}
