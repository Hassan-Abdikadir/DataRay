import { PageHeader } from "@/components/shared/page-header";
import { IndustriesSection } from "@/components/sections/industries-section";

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        eyebrow={{ en: "Industries", so: "Qaybaha Ganacsiga" }}
        title={{
          en: "Technology Built Across Key Sectors",
          so: "Teknoolajiyad U Adeegta Qaybaha Muhiimka ah",
        }}
        description={{
          en: "Serving financial institutions, retail networks, clinics, educational organizations, and public service centers.",
          so: "Waxaan u adeegnaa bangiyada, ganacsiyada, rugaha caafimaadka, waxbarashada, iyo hay'adaha bulshada.",
        }}
      />
      <IndustriesSection />
    </>
  );
}
