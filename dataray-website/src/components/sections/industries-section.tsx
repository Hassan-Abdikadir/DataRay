"use client";

import Link from "next/link";
import { industriesData } from "@/data/industries";
import { useLocale } from "@/features/localization/locale-provider";
import { SectionHeading } from "@/components/typography/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/animations/reveal";

export function IndustriesSection() {
  const { t } = useLocale();

  return (
    <section className="border-b border-border bg-card/40 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow={t({ en: "Industries", so: "Qaybaha Ganacsiga" })}
              title={t({
                en: "Built for Diverse Sectors",
                so: "Loogu Talagalay Qaybaha Kala Duwan",
              })}
            />
            <Link href="/industries" className="shrink-0">
              <Button variant="outline">
                {t({ en: "View Industries", so: "Eeg Qaybaha" })}
              </Button>
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industriesData.map((industry) => (
            <Card key={industry.id}>
              <CardHeader>
                <CardTitle className="text-base">{t(industry.name)}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t(industry.summary)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
