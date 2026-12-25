import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const resources = [
  {
    title: "Engineering Blog",
    href: "/blog",
    description: "Articles on software architecture, TypeScript, and DataRay Core.",
  },
  {
    title: "Case Studies",
    href: "/case-studies",
    description: "Architectural deep-dives into our platforms and workflows.",
  },
  {
    title: "Developer Docs",
    href: "/developers",
    description: "Integration boundaries, API contracts, and platform guides.",
  },
  {
    title: "FAQ",
    href: "/faq",
    description: "Answers to common questions about DataRay products and services.",
  },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        eyebrow={{ en: "Resources", so: "Ilaha" }}
        title={{
          en: "Documentation, Guides & Insights",
          so: "Dukumiintiyada, Hagayaasha & Falanqaynta",
        }}
        description={{
          en: "Explore technical articles, architecture notes, and answers from the DataRay engineering team.",
          so: "Sahami maqaallo farsamo, qoraallo qaab-dhismeed, iyo jawaabaha kooxda DataRay.",
        }}
      />
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          {resources.map((res) => (
            <Link key={res.href} href={res.href} className="group block">
              <Card className="h-full transition-colors group-hover:border-primary/60">
                <CardHeader>
                  <CardTitle className="group-hover:text-primary">
                    {res.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {res.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
