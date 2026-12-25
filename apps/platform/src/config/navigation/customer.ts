import type { NavGroup } from "@/types/rbac";

export const customerNavigation: NavGroup[] = [
  {
    id: "overview",
    label: "Overview",
    icon: "LayoutDashboard",
    href: "/customer",
    items: [
      { label: "Customer Overview", href: "/customer" },
      { label: "Account Activity", href: "/customer/activity" },
      { label: "Notifications", href: "/customer/notifications" },
    ],
  },
  {
    id: "organization",
    label: "Organization",
    icon: "Building2",
    href: "/customer/organization",
    items: [
      { label: "Organization Profile", href: "/customer/organization" },
      { label: "Team Members", href: "/customer/members" },
      { label: "Invitations", href: "/customer/members/invitations" },
      { label: "Member Roles", href: "/customer/members/roles" },
    ],
  },
  {
    id: "products",
    label: "Products",
    icon: "Boxes",
    href: "/customer/products",
    items: [
      { label: "My Products", href: "/customer/products" },
      { label: "Available Products", href: "/customer/products/available" },
      { label: "Active Products", href: "/customer/products/active" },
      { label: "Product Usage", href: "/customer/products/usage" },
    ],
  },
  {
    id: "subscriptions",
    label: "Subscriptions",
    icon: "Repeat",
    href: "/customer/subscriptions",
    items: [
      { label: "My Subscriptions", href: "/customer/subscriptions" },
      { label: "Available Plans", href: "/customer/subscriptions/plans" },
      { label: "Upgrade Plan", href: "/customer/subscriptions/upgrade" },
      { label: "Renewals", href: "/customer/subscriptions/renewals" },
    ],
  },
  {
    id: "billing",
    label: "Billing & API",
    icon: "CreditCard",
    href: "/customer/billing",
    items: [
      { label: "Billing Overview", href: "/customer/billing" },
      { label: "Invoices", href: "/customer/billing/invoices" },
      { label: "Payment History", href: "/customer/billing/payments" },
      { label: "Usage Dashboard", href: "/customer/usage" },
      { label: "API Keys", href: "/customer/api-keys" },
      { label: "Integrations", href: "/customer/integrations" },
    ],
  },
  {
    id: "support",
    label: "Support & Settings",
    icon: "LifeBuoy",
    href: "/customer/support",
    items: [
      { label: "Support Center", href: "/customer/support" },
      { label: "My Tickets", href: "/customer/support/tickets" },
      { label: "Create Ticket", href: "/customer/support/create" },
      { label: "Knowledge Base", href: "/customer/support/knowledge-base" },
      { label: "Settings", href: "/customer/settings" },
    ],
  },
];
