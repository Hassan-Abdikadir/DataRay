import { PageHeader } from "@/components/shared/page-header";
import { SolutionsSection } from "@/components/sections/solutions-section";

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow={{ en: "Solutions", so: "Xalalka" }}
        title={{
          en: "Integrated Enterprise Solutions",
          so: "Xalalka Isku Xidhan ee Shirkadaha",
        }}
        description={{
          en: "Combine DataRay products into cohesive workflows tailored to commerce, workforce operations, and security.",
          so: "Isku xidh badeecadaha DataRay si ay ula jaanqaadaan hawlaha ganacsigaaga.",
        }}
      />
      <SolutionsSection />
    </>
  );
}
