import { PageHeader } from "@/components/shared/page-header";
import { ContactForm } from "@/components/forms/contact-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow={{ en: "Contact", so: "La Xidhiidh" }}
        title={{
          en: "Start a Conversation With DataRay",
          so: "La Hadal Kooxda DataRay",
        }}
        description={{
          en: "Reach out for product demonstrations, enterprise deployments, partnerships, or engineering inquiries.",
          so: "Nagala soo xidhiidh demo-yada badeecadaha, mashaariicda shirkadaha, ama iskaashiga.",
        }}
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <Card>
              <CardHeader>
                <CardTitle>Send Us a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <ContactForm />
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Headquarters</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>DataRay Technologies</p>
                <p>Hargeisa, Somaliland</p>
                <p className="font-mono text-xs text-primary">
                  info@dataray.so
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
