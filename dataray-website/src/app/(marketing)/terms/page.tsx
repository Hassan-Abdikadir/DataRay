import { PageHeader } from "@/components/shared/page-header";

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow={{ en: "Legal", so: "Sharciga" }}
        title={{ en: "Terms of Service", so: "Shuruudaha Adeegga" }}
        description={{
          en: "Terms governing access to the DataRay Technologies corporate website and product information.",
          so: "Shuruudaha khuseeya isticmaalka website-ka DataRay Technologies.",
        }}
      />
      <section className="py-16">
        <div className="mx-auto max-w-3xl space-y-5 px-4 text-sm text-muted-foreground leading-relaxed sm:px-6">
          <p>
            By accessing this website, you agree to use its content for lawful
            informational and business inquiry purposes. All product names,
            branding, and trademarks belong to DataRay Technologies.
          </p>
          <p>
            Enterprise software deployments and SaaS subscriptions are governed
            by separate master service agreements between DataRay Technologies
            and each client organization.
          </p>
        </div>
      </section>
    </>
  );
}
