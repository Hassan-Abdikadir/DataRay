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

export default async function ProductManagerSubPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const title = toTitle(slug);
  return (
    <RoleSectionView
      role="product-manager"
      title={title}
      description={`Product lifecycle & delivery view for ${title}.`}
    />
  );
}
