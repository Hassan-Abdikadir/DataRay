import { PageHeader } from "@/components/shared/page-header";
import { TechInnovationSection } from "@/components/sections/tech-innovation-section";

export default function TechnologyPage() {
  return (
    <>
      <PageHeader
        eyebrow={{ en: "Technology", so: "Teknoolajiyadda" }}
        title={{
          en: "Modern Stack & Engineering Discipline",
          so: "Teknoolajiyad Casri ah & Anshax Injineernimo",
        }}
        description={{
          en: "The languages, frameworks, databases, and security standards powering DataRay Technologies and DataRay Core.",
          so: "Luuqadaha, frameworks-ka, database-yada, iyo heerarka amniga ee ku shaqeeya DataRay.",
        }}
      />
      <TechInnovationSection />
    </>
  );
}
