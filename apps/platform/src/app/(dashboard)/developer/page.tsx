import { RoleSectionView } from "@/components/dashboard/role-section-view";

export default function DeveloperOverviewPage() {
  return (
    <RoleSectionView
      role="developer"
      title="Engineering Workspace"
      description="Manage assigned coding tasks, Kanban workflow, authorized GitHub repositories, APIs, and deployments."
      actionLabel="Open Kanban"
      actionHref="/developer/tasks/board"
      kpis={[
        { title: "Assigned Projects", value: "—", hint: "Scoped by RBAC", accent: "highlight" },
        { title: "My Tasks", value: "—", hint: "Connect Tasks API" },
        { title: "Open Pull Requests", value: "—", hint: "GitHub App Auth" },
        { title: "Recent Deployments", value: "—", hint: "CI/CD Pipeline" },
      ]}
    />
  );
}
