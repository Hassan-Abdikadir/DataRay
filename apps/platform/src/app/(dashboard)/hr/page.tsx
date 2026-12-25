import { RoleSectionView } from "@/components/dashboard/role-section-view";

export default function HrOverviewPage() {
  return (
    <RoleSectionView
      role="hr"
      title="Human Resources Overview"
      description="Manage employee directory, recruitment, onboarding, attendance, leave approvals, and performance."
      actionLabel="Add Employee"
      actionHref="/hr/employees/create"
      kpis={[
        { title: "Total Employees", value: "—", hint: "Connect HR API", accent: "highlight" },
        { title: "Pending Leave Requests", value: "—", hint: "Connect Leave API" },
        { title: "Open Job Positions", value: "—", hint: "Recruitment" },
        { title: "Attendance Rate", value: "—", hint: "Connect Attendance" },
      ]}
    />
  );
}
