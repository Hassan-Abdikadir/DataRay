import { RoleSectionView } from "@/components/dashboard/role-section-view";

function toTitle(slug: string[]) {
  return slug
    .map((s) =>
      s
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ")
    )
    .join(" · ");
}

export default async function CompanySubPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const title = toTitle(slug);
  return (
    <RoleSectionView
      role="company"
      title={title}
      description={`Company operations workspace for ${title}.`}
    />
  );
}
