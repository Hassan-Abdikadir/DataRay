import { DashboardShell } from "@/components/layout/dashboard-shell";
import { RoleSectionView } from "@/components/dashboard/role-section-view";

export default async function ProfileSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const title = section
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <DashboardShell role="owner">
      <RoleSectionView
        role="owner"
        title={title}
        description={`Manage your global ${title.toLowerCase()} settings in DataRay Core.`}
      />
    </DashboardShell>
  );
}
