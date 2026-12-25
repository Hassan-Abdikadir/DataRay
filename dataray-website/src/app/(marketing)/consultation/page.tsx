import { PageHeader } from "@/components/shared/page-header";
import { ContactForm } from "@/components/forms/contact-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ConsultationPage() {
  return (
    <>
      <PageHeader
        eyebrow={{ en: "Consultation", so: "La-tashiga" }}
        title={{
          en: "Request an Engineering Consultation",
          so: "Codso La-tashi Injineernimo",
        }}
        description={{
          en: "Discuss your organization's software architecture, ERP deployment, or custom engineering roadmap with our team.",
          so: "Kala hadal kooxdayada qaab-dhismeedka software-kaaga, ERP-ga, ama mashruuc kuu gaar ah.",
        }}
      />
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Card>
            <CardHeader>
              <CardTitle>Consultation Request</CardTitle>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
