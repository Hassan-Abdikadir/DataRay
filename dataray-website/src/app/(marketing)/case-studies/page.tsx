import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const studies = [
  {
    title: "Multi-Branch Billing & Inventory Architecture (SomBill ERP)",
    tag: "Enterprise ERP",
    summary:
      "Designing branch-isolated stock ledgers, invoice generation, and role-based permissions for growing retail and wholesale operations.",
    href: "/products/sombill-erp",
  },
  {
    title: "Queue Orchestration for High-Traffic Service Centers (SmartQueue)",
    tag: "Operations",
    summary:
      "Structuring digital ticket routing, counter displays, and wait-time visibility for banks, clinics, and public offices.",
    href: "/products/smartqueue",
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <PageHeader
        eyebrow={{ en: "Case Studies", so: "Daraasadaha" }}
        title={{
          en: "System Implementations & Architecture",
          so: "Hirgelinta Nidaamyada & Qaab-Dhismeedka",
        }}
        description={{
          en: "Technical overviews of how DataRay products solve operational problems.",
          so: "Faahfaahin farsamo oo ku saabsan sida badeecadaha DataRay u xalliyaan hawlaha.",
        }}
      />
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          {studies.map((item) => (
            <Link key={item.title} href={item.href} className="group block">
              <Card className="h-full transition-colors group-hover:border-primary/60">
                <CardHeader>
                  <Badge variant="secondary" className="w-fit">
                    {item.tag}
                  </Badge>
                  <CardTitle className="mt-3 group-hover:text-primary">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.summary}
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
