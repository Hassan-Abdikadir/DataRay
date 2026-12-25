import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PartnersPage() {
  return (
    <>
      <PageHeader
        eyebrow={{ en: "Partners", so: "Shuraakada" }}
        title={{
          en: "Partner With DataRay Technologies",
          so: "La Shaqee DataRay Technologies",
        }}
        description={{
          en: "Collaborate with us on enterprise deployments, systems integration, and regional technology initiatives.",
          so: "Nagala shaqee hirgelinta nidaamyada shirkadaha iyo iskaashiga teknoolajiyadda.",
        }}
      />
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Card>
            <CardHeader>
              <CardTitle>Technology & Implementation Partnerships</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <p>
                We work with implementation consultants, educational
                institutions, and enterprise organizations looking to adopt or
                integrate DataRay products.
              </p>
              <Link href="/contact?topic=partnership">
                <Button>Request Partnership Discussion</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
