import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const departments = [
  "Software Engineering",
  "AI & Data Science",
  "Cybersecurity",
  "Product Development",
  "Finance & Accounting",
  "Human Resources",
  "Marketing & Sales",
  "Customer Support",
];

export default function TeamPage() {
  return (
    <>
      <PageHeader
        eyebrow={{ en: "Our Team", so: "Kooxdeena" }}
        title={{
          en: "Hybrid Departments & Project-Based Engineering",
          so: "Qaybaha Shirkadda & Kooxaha Mashaariicda",
        }}
        description={{
          en: "DataRay Technologies operates with specialized departments and focused cross-functional product teams.",
          so: "DataRay Technologies waxay ku shaqaysaa qaybo takhasus leh iyo kooxo mashaariic oo isku dhafan.",
        }}
      />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {departments.map((dept) => (
              <Card key={dept}>
                <CardHeader>
                  <CardTitle className="text-base">{dept}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">
                    Core DataRay department supporting product delivery and
                    operations.
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
