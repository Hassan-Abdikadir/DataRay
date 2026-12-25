import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const values = [
  {
    title: "Engineering Rigor",
    description:
      "We design systems with clean boundaries, strong type safety, and verifiable correctness rather than shortcuts.",
  },
  {
    title: "Security by Design",
    description:
      "Role-based access control, multi-tenant isolation, and server-side validation are built in from day one.",
  },
  {
    title: "Practical Innovation",
    description:
      "We apply AI and automation where they measurably improve clarity, reliability, and decision-making.",
  },
  {
    title: "Honest Craftsmanship",
    description:
      "We ship real capabilities, clear documentation, and transparent architecture without inflated claims.",
  },
];

export default function ValuesPage() {
  return (
    <>
      <PageHeader
        eyebrow={{ en: "Our Values", so: "Qiyamkeena" }}
        title={{
          en: "Principles That Guide Every Line of Code",
          so: "Mabaadi'da Haga Shaqo Kasta",
        }}
        description={{
          en: "How we architect products, collaborate across teams, and serve our customers.",
          so: "Sida aan u naqshadeyno badeecadaha, u wada shaqayno, una adeegno macaamiisha.",
        }}
      />
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          {values.map((v) => (
            <Card key={v.title}>
              <CardHeader>
                <CardTitle>{v.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {v.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
