import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { ProductsSection } from "@/components/sections/products-section";
import { ExpertiseSection } from "@/components/sections/expertise-section";
import { SolutionsSection } from "@/components/sections/solutions-section";
import { IndustriesSection } from "@/components/sections/industries-section";
import { WhyDataRaySection } from "@/components/sections/why-dataray-section";
import { ProcessSection } from "@/components/sections/process-section";
import { TechInnovationSection } from "@/components/sections/tech-innovation-section";
import { CtaSection } from "@/components/sections/cta-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProductsSection />
      <ExpertiseSection />
      <SolutionsSection />
      <IndustriesSection />
      <WhyDataRaySection />
      <ProcessSection />
      <TechInnovationSection />
      <CtaSection />
    </>
  );
}
