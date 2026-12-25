"use client";

import Link from "next/link";
import { servicesData } from "@/data/services";
import { useLocale } from "@/features/localization/locale-provider";
import { SectionHeading } from "@/components/typography/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/animations/reveal";

export function ExpertiseSection() {
  const { locale, t } = useLocale();

  return (
    <section className="border-b border-border bg-card/40 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow={t({ en: "Technology Expertise", so: "Khibradda Farsamada" })}
              title={t({
                en: "Engineering Services & Capabilities",
                so: "Adeegyada & Awoodaha Injineerinka",
              })}
              description={t({
                en: "Beyond our SaaS products, our engineering teams architect custom enterprise systems and cloud infrastructure.",
                so: "Marka laga reebo badeecadahayaga, kooxahayagu waxay dhisaan nidaamyo gaar ah iyo kaabayaal cloud.",
              })}
            />
            <Link href="/services" className="shrink-0">
              <Button variant="outline">
                {t({ en: "Explore Services", so: "Eeg Adeegyada" })}
              </Button>
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {servicesData.map((service) => (
            <Card key={service.id}>
              <CardHeader>
                <CardTitle>{t(service.title)}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t(service.description)}
                </p>
                <ul className="space-y-1.5 text-xs text-foreground">
                  {service.deliverables[locale].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
