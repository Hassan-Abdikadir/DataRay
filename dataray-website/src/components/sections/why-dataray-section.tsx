"use client";

import { companyData } from "@/data/company";
import { useLocale } from "@/features/localization/locale-provider";
import { SectionHeading } from "@/components/typography/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal } from "@/components/animations/reveal";

export function WhyDataRaySection() {
  const { t } = useLocale();

  return (
    <section className="border-b border-border py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={t({ en: "Why DataRay", so: "Maxaad U Dooranaysaa DataRay" })}
            title={t({
              en: "Architecture That Earns Long-Term Trust",
              so: "Qaab-Dhismeed Lagu Kalsoonaan Karo",
            })}
          />
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {companyData.whyDataRay.map((item, idx) => (
            <Card key={item.title.en}>
              <CardHeader>
                <span className="font-mono text-xs text-primary">
                  0{idx + 1}
                </span>
                <CardTitle className="mt-2">{t(item.title)}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t(item.description)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
