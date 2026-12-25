import { RoleSectionView } from "@/components/dashboard/role-section-view";

export default function ProductManagerOverviewPage() {
  return (
    <RoleSectionView
      role="product-manager"
      title="Product Management Overview"
      description="Manage assigned DataRay products, roadmaps, requirements, sprints, QA, and releases."
      actionLabel="Create Roadmap"
      actionHref="/product-manager/roadmaps/create"
      kpis={[
        { title: "Assigned Products", value: "7", hint: "Portfolio", accent: "highlight" },
        { title: "Active Sprints", value: "—", hint: "Connect Projects API" },
        { title: "Open Bugs", value: "—", hint: "Connect QA Tracker" },
        { title: "Upcoming Releases", value: "—", hint: "Connect Releases" },
      ]}
    />
  );
}
