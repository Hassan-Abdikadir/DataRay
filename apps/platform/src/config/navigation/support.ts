import type { NavGroup } from "@/types/rbac";

export const supportNavigation: NavGroup[] = [
  {
    id: "overview",
    label: "Overview",
    icon: "LayoutDashboard",
    href: "/support",
    items: [
      { label: "Support Overview", href: "/support" },
      { label: "Support Analytics", href: "/support/analytics" },
      { label: "Support Activity", href: "/support/activity" },
    ],
  },
  {
    id: "tickets",
    label: "Tickets",
    icon: "Ticket",
    href: "/support/tickets",
    items: [
      { label: "All Tickets", href: "/support/tickets" },
      { label: "My Tickets", href: "/support/tickets/my-tickets" },
      { label: "Unassigned", href: "/support/tickets/unassigned" },
      { label: "Open Tickets", href: "/support/tickets/open" },
      { label: "Priority Tickets", href: "/support/tickets/priority" },
      { label: "Escalations", href: "/support/escalations" },
    ],
  },
  {
    id: "conversations",
    label: "Conversations",
    icon: "MessageSquare",
    href: "/support/conversations",
    items: [
      { label: "All Conversations", href: "/support/conversations" },
      { label: "Shared Inbox", href: "/support/conversations/inbox" },
      { label: "Internal Notes", href: "/support/conversations/internal" },
      { label: "Saved Replies", href: "/support/saved-replies" },
    ],
  },
  {
    id: "customers",
    label: "Customers",
    icon: "Users",
    href: "/support/customers",
    items: [
      { label: "Customer Directory", href: "/support/customers" },
      { label: "Organizations", href: "/support/customers/organizations" },
      { label: "Customer Feedback", href: "/support/customers/feedback" },
    ],
  },
  {
    id: "kb",
    label: "Knowledge Base",
    icon: "BookOpen",
    href: "/support/knowledge-base",
    items: [
      { label: "Knowledge Base", href: "/support/knowledge-base" },
      { label: "Articles", href: "/support/knowledge-base/articles" },
      { label: "Create Article", href: "/support/knowledge-base/create" },
      { label: "Support Reports", href: "/support/reports" },
      { label: "Settings", href: "/support/settings" },
    ],
  },
];
