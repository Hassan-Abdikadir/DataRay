import { DashboardShell } from "@/components/layout/dashboard-shell";
import { RoleSectionView } from "@/components/dashboard/role-section-view";

export default async function HelpSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const title = section.charAt(0).toUpperCase() + section.slice(1);

  return (
    <DashboardShell role="owner">
      <RoleSectionView
        role="owner"
        title={`Help · ${title}`}
        description={`DataRay Core ${title.toLowerCase()} resources and guidance.`}
      />
    </DashboardShell>
  );
}
