import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function VisionMissionPage() {
  return (
    <>
      <PageHeader
        eyebrow={{ en: "Vision & Mission", so: "Aragtida & Himilada" }}
        title={{
          en: "Technology. Intelligence. Innovation.",
          so: "Teknoolajiyad. Sirdoon. Hal-abuur.",
        }}
        description={{
          en: "Our direction is centered on building resilient software systems that empower organizations to operate with clarity and speed.",
          so: "Jihadeenu waxay ku qotontaa dhismaha nidaamyo adag oo hay'adaha u suurtageliya inay si hufan u shaqeeyaan.",
        }}
      />
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <Card>
            <CardHeader>
              <CardTitle>Our Vision</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                To be a trusted international software engineering company
                powering modern enterprises and digital ecosystems from
                Somaliland to global markets through DataRay Core.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                To engineer reliable SaaS platforms, practical AI intelligence,
                and developer-ready systems that simplify operations, strengthen
                security, and cultivate local engineering talent.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
