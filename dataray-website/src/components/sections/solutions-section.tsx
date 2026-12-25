"use client";

import Link from "next/link";
import { solutionsData } from "@/data/solutions";
import { useLocale } from "@/features/localization/locale-provider";
import { SectionHeading } from "@/components/typography/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/animations/reveal";

export function SolutionsSection() {
  const { t } = useLocale();

  return (
    <section className="border-b border-border py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow={t({ en: "Solutions", so: "Xalalka" })}
              title={t({
                en: "Integrated Workflows Across Operations",
                so: "Nidaamyo Isku Xidhan oo Hawlaha Maamula",
              })}
            />
            <Link href="/solutions" className="shrink-0">
              <Button variant="outline">
                {t({ en: "All Solutions", so: "Dhammaan Xalalka" })}
              </Button>
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {solutionsData.map((sol) => (
            <Card key={sol.id}>
              <CardHeader>
                <CardTitle>{t(sol.title)}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t(sol.description)}
                </p>
                <div className="flex flex-wrap gap-2">
                  {sol.products.map((prod) => (
                    <Badge key={prod} variant="secondary">
                      {prod}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
