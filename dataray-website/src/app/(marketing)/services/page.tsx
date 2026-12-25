import { PageHeader } from "@/components/shared/page-header";
import { ExpertiseSection } from "@/components/sections/expertise-section";

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow={{ en: "Services", so: "Adeegyada" }}
        title={{
          en: "Software Engineering & Cloud Services",
          so: "Adeegyada Injineerinka Software & Cloud",
        }}
        description={{
          en: "From bespoke enterprise applications to multi-tenant SaaS architecture and security diagnostics.",
          so: "Laga bilaabo dhismaha codsiyada gaarka ah ilaa naqshadeynta SaaS iyo amniga.",
        }}
      />
      <ExpertiseSection />
    </>
  );
}
