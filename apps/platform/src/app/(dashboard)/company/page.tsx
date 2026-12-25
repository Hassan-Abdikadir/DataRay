import { RoleSectionView } from "@/components/dashboard/role-section-view";

const departments = [
  { name: "Software Engineering", head: "TBD", teams: "Core & Product", status: "Active" },
  { name: "AI & Data Science", head: "TBD", teams: "Intelligence", status: "Active" },
  { name: "Cybersecurity", head: "TBD", teams: "SecureScan", status: "Active" },
  { name: "Product Development", head: "TBD", teams: "Product Ops", status: "Active" },
  { name: "Finance & Accounting", head: "TBD", teams: "Finance", status: "Active" },
  { name: "Human Resources", head: "TBD", teams: "People Ops", status: "Active" },
  { name: "Marketing & Sales", head: "TBD", teams: "Growth", status: "Active" },
  { name: "Customer Support", head: "TBD", teams: "Support Desk", status: "Active" },
];

export default function CompanyOverviewPage() {
  return (
    <RoleSectionView
      role="company"
      title="Company Operations Dashboard"
      description="Coordinate daily company operations, employees, departments, attendance, and internal projects."
      actionLabel="Add Employee"
      actionHref="/company/employees/create"
      kpis={[
        { title: "Departments", value: "8", hint: "Configured", accent: "highlight" },
        { title: "Active Employees", value: "—", hint: "Connect HR API" },
        { title: "Pending Leave Requests", value: "—", hint: "Connect Attendance" },
        { title: "Ongoing Projects", value: "—", hint: "Connect Projects" },
      ]}
      tableTitle="Company Departments"
      columns={[
        { key: "name", header: "Department" },
        { key: "head", header: "Head" },
        { key: "teams", header: "Focus" },
        { key: "status", header: "Status" },
      ]}
      rows={departments}
    />
  );
}
