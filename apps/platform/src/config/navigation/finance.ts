import type { NavGroup } from "@/types/rbac";

export const financeNavigation: NavGroup[] = [
  {
    id: "overview",
    label: "Overview",
    icon: "LayoutDashboard",
    href: "/finance",
    items: [
      { label: "Financial Overview", href: "/finance" },
      { label: "Financial Analytics", href: "/finance/analytics" },
      { label: "Financial Activity", href: "/finance/activity" },
    ],
  },
  {
    id: "accounting",
    label: "Accounting",
    icon: "BookOpen",
    href: "/finance/accounting",
    items: [
      { label: "Accounting Overview", href: "/finance/accounting" },
      { label: "Chart of Accounts", href: "/finance/accounts" },
      { label: "General Ledger", href: "/finance/ledger" },
      { label: "Journal Entries", href: "/finance/journal-entries" },
      { label: "Trial Balance", href: "/finance/trial-balance" },
      { label: "Bank Reconciliation", href: "/finance/reconciliation" },
    ],
  },
  {
    id: "revenue",
    label: "Revenue",
    icon: "TrendingUp",
    href: "/finance/revenue",
    items: [
      { label: "Revenue Overview", href: "/finance/revenue" },
      { label: "Revenue Streams", href: "/finance/revenue/streams" },
      { label: "Forecast", href: "/finance/revenue/forecast" },
    ],
  },
  {
    id: "expenses",
    label: "Expenses",
    icon: "Receipt",
    href: "/finance/expenses",
    items: [
      { label: "All Expenses", href: "/finance/expenses" },
      { label: "Record Expense", href: "/finance/expenses/create" },
      { label: "Approvals", href: "/finance/expenses/approvals" },
    ],
  },
  {
    id: "billing",
    label: "Billing & Invoices",
    icon: "FileText",
    href: "/finance/invoices",
    items: [
      { label: "All Invoices", href: "/finance/invoices" },
      { label: "Create Invoice", href: "/finance/invoices/create" },
      { label: "Overdue Invoices", href: "/finance/invoices/overdue" },
      { label: "All Payments", href: "/finance/payments" },
      { label: "Transactions", href: "/finance/transactions" },
      { label: "Subscriptions", href: "/finance/subscriptions" },
    ],
  },
  {
    id: "reports",
    label: "Reports & Settings",
    icon: "BarChart3",
    href: "/finance/reports",
    items: [
      { label: "Financial Reports", href: "/finance/reports" },
      { label: "Cash Flow", href: "/finance/cash-flow" },
      { label: "Profit & Loss", href: "/finance/profit-loss" },
      { label: "Balance Sheet", href: "/finance/balance-sheet" },
      { label: "Settings", href: "/finance/settings" },
    ],
  },
];
