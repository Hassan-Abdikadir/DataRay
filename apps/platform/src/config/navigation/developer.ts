import type { NavGroup } from "@/types/rbac";

export const developerNavigation: NavGroup[] = [
  {
    id: "overview",
    label: "Overview",
    icon: "LayoutDashboard",
    href: "/developer",
    items: [
      { label: "Developer Dashboard", href: "/developer" },
      { label: "Development Activity", href: "/developer/activity" },
      { label: "My Workload", href: "/developer/workload" },
    ],
  },
  {
    id: "projects",
    label: "Projects",
    icon: "FolderKanban",
    href: "/developer/projects",
    items: [
      { label: "My Projects", href: "/developer/projects" },
      { label: "Active Projects", href: "/developer/projects/active" },
      { label: "Completed", href: "/developer/projects/completed" },
    ],
  },
  {
    id: "tasks",
    label: "Tasks & Sprints",
    icon: "CheckSquare",
    href: "/developer/tasks",
    items: [
      { label: "My Tasks", href: "/developer/tasks" },
      { label: "Kanban Board", href: "/developer/tasks/board" },
      { label: "My Sprints", href: "/developer/sprints" },
      { label: "Milestones", href: "/developer/milestones" },
    ],
  },
  {
    id: "github",
    label: "GitHub & Code",
    icon: "GitBranch",
    href: "/developer/repositories",
    items: [
      { label: "Repositories", href: "/developer/repositories" },
      { label: "Pull Requests", href: "/developer/pull-requests" },
      { label: "Issues", href: "/developer/issues" },
      { label: "Branches", href: "/developer/branches" },
      { label: "Commit History", href: "/developer/commits" },
    ],
  },
  {
    id: "api",
    label: "API & Docs",
    icon: "Terminal",
    href: "/developer/api-explorer",
    items: [
      { label: "API Explorer", href: "/developer/api-explorer" },
      { label: "API Keys", href: "/developer/api-keys" },
      { label: "Documentation", href: "/developer/documentation" },
      { label: "Environments", href: "/developer/environment" },
    ],
  },
  {
    id: "deployments",
    label: "Deployments",
    icon: "Rocket",
    href: "/developer/deployments",
    items: [
      { label: "Deployments", href: "/developer/deployments" },
      { label: "Releases", href: "/developer/releases" },
      { label: "Build History", href: "/developer/builds" },
      { label: "Error Monitoring", href: "/developer/error-monitoring" },
      { label: "Settings", href: "/developer/settings" },
    ],
  },
];
