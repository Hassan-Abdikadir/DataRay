import type { NavGroup } from "@/types/rbac";

export const productManagerNavigation: NavGroup[] = [
  {
    id: "overview",
    label: "Overview",
    icon: "LayoutDashboard",
    href: "/product-manager",
    items: [
      { label: "Product Overview", href: "/product-manager" },
      { label: "Product Activity", href: "/product-manager/activity" },
      { label: "Product Analytics", href: "/product-manager/analytics" },
    ],
  },
  {
    id: "products",
    label: "Products",
    icon: "Boxes",
    href: "/product-manager/products",
    items: [
      { label: "My Products", href: "/product-manager/products" },
      { label: "Creation Request", href: "/product-manager/products/create" },
      { label: "Active Products", href: "/product-manager/products/active" },
      { label: "Product Teams", href: "/product-manager/products/teams" },
    ],
  },
  {
    id: "roadmaps",
    label: "Roadmaps & Features",
    icon: "Map",
    href: "/product-manager/roadmaps",
    items: [
      { label: "Product Roadmaps", href: "/product-manager/roadmaps" },
      { label: "Requirements", href: "/product-manager/requirements" },
      { label: "Features", href: "/product-manager/features" },
      { label: "Prioritization", href: "/product-manager/priorities" },
      { label: "Customer Feedback", href: "/product-manager/feedback" },
    ],
  },
  {
    id: "projects",
    label: "Projects & Sprints",
    icon: "FolderKanban",
    href: "/product-manager/projects",
    items: [
      { label: "Product Projects", href: "/product-manager/projects" },
      { label: "Product Tasks", href: "/product-manager/tasks" },
      { label: "Kanban Board", href: "/product-manager/kanban" },
      { label: "Sprints", href: "/product-manager/sprints" },
      { label: "Milestones", href: "/product-manager/milestones" },
    ],
  },
  {
    id: "qa",
    label: "Quality Assurance",
    icon: "Bug",
    href: "/product-manager/bugs",
    items: [
      { label: "Bugs & Issues", href: "/product-manager/bugs" },
      { label: "Testing Overview", href: "/product-manager/testing" },
      { label: "Test Cases", href: "/product-manager/testing/test-cases" },
      { label: "Quality Reports", href: "/product-manager/quality" },
    ],
  },
  {
    id: "releases",
    label: "Releases & Docs",
    icon: "Rocket",
    href: "/product-manager/releases",
    items: [
      { label: "All Releases", href: "/product-manager/releases" },
      { label: "Create Release", href: "/product-manager/releases/create" },
      { label: "Changelog", href: "/product-manager/changelog" },
      { label: "Documentation", href: "/product-manager/documentation" },
      { label: "Settings", href: "/product-manager/settings" },
    ],
  },
];
