"use client";

import Link from "next/link";
import { useLocale } from "@/features/localization/locale-provider";
import { SectionHeading } from "@/components/typography/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/animations/reveal";

const coreTechnologies = [
  "Next.js App Router",
  "TypeScript",
  "Tailwind CSS",
  "PostgreSQL",
  "Prisma ORM",
  "NestJS",
  "Redis",
  "Zod Validation",
];

export function TechInnovationSection() {
  const { t } = useLocale();

  return (
    <section className="border-b border-border bg-card/40 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow={t({
                  en: "Technology Stack & Innovation",
                  so: "Teknoolajiyadda & Hal-abuurka",
                })}
                title={t({
                  en: "Modern Engineering Foundations for DataRay Core",
                  so: "Aasaaska Casriga ah ee DataRay Core",
                })}
                description={t({
                  en: "We standardize on battle-tested TypeScript, React, PostgreSQL, and modular service boundaries so every product remains fast, secure, and maintainable.",
                  so: "Waxaan adeegsanaa teknoolajiyado la tijaabiyay sida TypeScript, React, iyo PostgreSQL si badeecad kasta ay u noqoto mid degdeg ah oo sugan.",
                })}
              />
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/developers">
                  <Button variant="outline">
                    {t({ en: "Developer Architecture", so: "Horumariyayaasha" })}
                  </Button>
                </Link>
                <Link href="/case-studies">
                  <Button variant="ghost">
                    {t({ en: "Case Studies →", so: "Daraasadaha →" })}
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl border border-border bg-card p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {t({ en: "Core Engineering Stack", so: "Qalabka Injineerinka" })}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {coreTechnologies.map((tech) => (
                    <Badge key={tech} variant="outline" className="py-1.5 px-3">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
