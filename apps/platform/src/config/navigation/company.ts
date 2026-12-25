import type { NavGroup } from "@/types/rbac";

export const companyNavigation: NavGroup[] = [
  {
    id: "overview",
    label: "Overview",
    icon: "LayoutDashboard",
    href: "/company",
    items: [
      { label: "Company Dashboard", href: "/company" },
      { label: "Operational Overview", href: "/company/overview" },
      { label: "Company Activity", href: "/company/activity" },
      { label: "Announcements", href: "/company/announcements" },
    ],
  },
  {
    id: "employees",
    label: "Employees",
    icon: "Users",
    href: "/company/employees",
    items: [
      { label: "Employee Directory", href: "/company/employees" },
      { label: "Add Employee", href: "/company/employees/create" },
      { label: "Profiles", href: "/company/employees/profiles" },
      { label: "Invitations", href: "/company/employees/invitations" },
      { label: "Organization Chart", href: "/company/employees/organization-chart" },
    ],
  },
  {
    id: "departments",
    label: "Departments",
    icon: "Building2",
    href: "/company/departments",
    items: [
      { label: "All Departments", href: "/company/departments" },
      { label: "Create Department", href: "/company/departments/create" },
      { label: "Department Heads", href: "/company/departments/heads" },
      { label: "Structure", href: "/company/departments/structure" },
    ],
  },
  {
    id: "teams",
    label: "Teams",
    icon: "Network",
    href: "/company/teams",
    items: [
      { label: "All Teams", href: "/company/teams" },
      { label: "Create Team", href: "/company/teams/create" },
      { label: "Members", href: "/company/teams/members" },
      { label: "Assignments", href: "/company/teams/assignments" },
      { label: "Workload", href: "/company/teams/workload" },
    ],
  },
  {
    id: "attendance",
    label: "Attendance & Leave",
    icon: "CalendarCheck",
    href: "/company/attendance",
    items: [
      { label: "Attendance Overview", href: "/company/attendance" },
      { label: "Records", href: "/company/attendance/records" },
      { label: "Leave Requests", href: "/company/leave-requests" },
      { label: "Leave Approvals", href: "/company/leave-requests/approvals" },
    ],
  },
  {
    id: "operations",
    label: "Operations",
    icon: "FolderKanban",
    href: "/company/projects",
    items: [
      { label: "Company Projects", href: "/company/projects" },
      { label: "Company Tasks", href: "/company/tasks" },
      { label: "Meetings", href: "/company/meetings" },
      { label: "Documents", href: "/company/documents" },
      { label: "Expenses", href: "/company/expenses" },
    ],
  },
  {
    id: "reports",
    label: "Reports & Settings",
    icon: "BarChart3",
    href: "/company/reports",
    items: [
      { label: "Company Reports", href: "/company/reports" },
      { label: "Employee Reports", href: "/company/reports/employees" },
      { label: "Operational Reports", href: "/company/reports/operations" },
      { label: "Settings", href: "/company/settings" },
    ],
  },
];
