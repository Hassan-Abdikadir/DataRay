import Link from "next/link";
import { productsData } from "@/data/products";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow={{ en: "Portfolio", so: "Mashaariicda" }}
        title={{
          en: "Software Products & Platforms",
          so: "Badeecadaha & Nidaamyada La Dhisay",
        }}
        description={{
          en: "Explore the software systems designed and operated by DataRay Technologies.",
          so: "Sahami nidaamyada software-ka ee ay naqshadeysay DataRay Technologies.",
        }}
      />
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {productsData.map((p) => (
            <Link
              key={p.slug}
              href={`/products/${p.slug}`}
              className="group block"
            >
              <Card className="h-full transition-colors group-hover:border-primary/60">
                <CardHeader>
                  <Badge variant="secondary" className="w-fit">
                    {p.category.en}
                  </Badge>
                  <CardTitle className="mt-3 group-hover:text-primary">
                    {p.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {p.tagline.en}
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
