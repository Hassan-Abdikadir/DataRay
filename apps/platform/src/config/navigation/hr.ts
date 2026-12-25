import type { NavGroup } from "@/types/rbac";

export const hrNavigation: NavGroup[] = [
  {
    id: "overview",
    label: "Overview",
    icon: "LayoutDashboard",
    href: "/hr",
    items: [
      { label: "HR Overview", href: "/hr" },
      { label: "HR Analytics", href: "/hr/analytics" },
      { label: "HR Activity", href: "/hr/activity" },
    ],
  },
  {
    id: "employees",
    label: "Employees",
    icon: "Users",
    href: "/hr/employees",
    items: [
      { label: "Employee Directory", href: "/hr/employees" },
      { label: "Add Employee", href: "/hr/employees/create" },
      { label: "Profiles", href: "/hr/employees/profiles" },
      { label: "Documents", href: "/hr/employees/documents" },
      { label: "Org Chart", href: "/hr/employees/organization-chart" },
    ],
  },
  {
    id: "recruitment",
    label: "Recruitment",
    icon: "Briefcase",
    href: "/hr/recruitment",
    items: [
      { label: "Recruitment Overview", href: "/hr/recruitment" },
      { label: "Job Openings", href: "/hr/recruitment/jobs" },
      { label: "Job Applications", href: "/hr/applications" },
      { label: "Onboarding", href: "/hr/onboarding" },
    ],
  },
  {
    id: "attendance",
    label: "Attendance",
    icon: "CalendarCheck",
    href: "/hr/attendance",
    items: [
      { label: "Attendance Overview", href: "/hr/attendance" },
      { label: "Records", href: "/hr/attendance/records" },
      { label: "Working Hours", href: "/hr/attendance/working-hours" },
    ],
  },
  {
    id: "leave",
    label: "Leave",
    icon: "CalendarOff",
    href: "/hr/leave",
    items: [
      { label: "Leave Overview", href: "/hr/leave" },
      { label: "Leave Requests", href: "/hr/leave/requests" },
      { label: "Leave Approvals", href: "/hr/leave/approvals" },
      { label: "Leave Balances", href: "/hr/leave/balances" },
    ],
  },
  {
    id: "payroll",
    label: "Payroll & Performance",
    icon: "Wallet",
    href: "/hr/payroll",
    items: [
      { label: "Payroll Overview", href: "/hr/payroll" },
      { label: "Payroll Records", href: "/hr/payroll/records" },
      { label: "Performance", href: "/hr/performance" },
      { label: "Training", href: "/hr/training" },
      { label: "HR Reports", href: "/hr/reports" },
      { label: "Settings", href: "/hr/settings" },
    ],
  },
];
