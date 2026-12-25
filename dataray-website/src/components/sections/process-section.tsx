"use client";

import { useLocale } from "@/features/localization/locale-provider";
import { SectionHeading } from "@/components/typography/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal } from "@/components/animations/reveal";

const steps = [
  {
    step: "01",
    title: { en: "Discovery & Architecture", so: "Falanqayn & Naqshadeyn" },
    desc: {
      en: "Define business requirements, RBAC boundaries, and normalized data models.",
      so: "Qeexidda baahiyaha ganacsiga, xuduudaha awoodaha (RBAC), iyo qaabka xogta.",
    },
  },
  {
    step: "02",
    title: { en: "Design System & Prototyping", so: "Naqshadda UI & Tijaabo" },
    desc: {
      en: "Establish dark-first, accessible components and clear user workflows.",
      so: "Diyaarinta UI nadiif ah oo la heli karo iyo hab-shaqeedka isticmaalaha.",
    },
  },
  {
    step: "03",
    title: { en: "Full-Stack Engineering & QA", so: "Dhismaha & Hubinta Tayada" },
    desc: {
      en: "Build modular TypeScript backends, APIs, and automated verification.",
      so: "Dhismaha backend-ka TypeScript, API-yada, iyo tijaabooyinka tayada.",
    },
  },
  {
    step: "04",
    title: { en: "Deployment & Operations", so: "Daabicidda & Kormeerka" },
    desc: {
      en: "Ship with CI/CD, observability, backups, and ongoing maintenance.",
      so: "Ku daabicidda CI/CD, kormeerka, kaydinta xogta, iyo dayactir joogto ah.",
    },
  },
];

export function ProcessSection() {
  const { t } = useLocale();

  return (
    <section className="border-b border-border py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={t({ en: "Development Process", so: "Habka Dhismaha" })}
            title={t({
              en: "How We Engineer Production Software",
              so: "Sida Aan U Dhisno Software-ka Rasmiga ah",
            })}
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => (
            <Card key={item.step}>
              <CardHeader>
                <span className="font-mono text-xs text-primary">
                  {item.step}
                </span>
                <CardTitle className="mt-2 text-base">
                  {t(item.title)}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t(item.desc)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
