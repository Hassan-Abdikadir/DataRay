import { PageHeader } from "@/components/shared/page-header";

export default function CookiesPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow={{ en: "Legal", so: "Sharciga" }}
        title={{ en: "Cookie Policy", so: "Siyaasadda Cookies-ka" }}
        description={{
          en: "How DataRay Technologies uses essential browser storage for theme, language, and consent preferences.",
          so: "Sida DataRay Technologies u isticmaasho kaydinta aasaasiga ah ee muuqaalka iyo luuqadda.",
        }}
      />
      <section className="py-16">
        <div className="mx-auto max-w-3xl space-y-4 px-4 text-sm text-muted-foreground leading-relaxed sm:px-6">
          <p>
            We use essential local storage keys solely to persist your selected
            theme (dark or light), language (English or Somali), and cookie
            consent preference.
          </p>
        </div>
      </section>
    </>
  );
}
