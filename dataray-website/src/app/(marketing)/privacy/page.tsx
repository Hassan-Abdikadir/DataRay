import { PageHeader } from "@/components/shared/page-header";

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow={{ en: "Legal", so: "Sharciga" }}
        title={{ en: "Privacy Policy", so: "Siyaasadda Asturnaanta" }}
        description={{
          en: "How DataRay Technologies handles contact inquiries, essential cookies, and personal data.",
          so: "Sida DataRay Technologies u maamusho xogta fariimaha iyo cookies-ka aasaasiga ah.",
        }}
      />
      <section className="py-16">
        <div className="mx-auto max-w-3xl space-y-5 px-4 text-sm text-muted-foreground leading-relaxed sm:px-6">
          <p>
            DataRay Technologies respects your privacy. Information submitted
            through our contact or newsletter forms is used solely to respond to
            your inquiry or deliver requested updates.
          </p>
          <p>
            We use essential browser storage only to remember your theme (dark
            or light mode), language preference (English or Somali), and cookie
            consent selection.
          </p>
        </div>
      </section>
    </>
  );
}
