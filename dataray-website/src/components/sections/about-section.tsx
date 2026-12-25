"use client";

import Link from "next/link";
import { companyData } from "@/data/company";
import { useLocale } from "@/features/localization/locale-provider";
import { SectionHeading } from "@/components/typography/section-heading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/animations/reveal";

export function AboutSection() {
  const { t } = useLocale();

  return (
    <section className="border-b border-border bg-card/40 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow={t(companyData.intro.eyebrow)}
                title={t(companyData.intro.title)}
                description={t(companyData.intro.description)}
              />
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/about">
                  <Button variant="outline">
                    {t({ en: "About DataRay", so: "Nagu Saabsan" })}
                  </Button>
                </Link>
                <Link href="/about/our-story">
                  <Button variant="ghost">
                    {t({ en: "Read Our Story →", so: "Akhri Sheekadeena →" })}
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-border bg-card p-6 font-mono text-xs space-y-3">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="text-muted-foreground">PLATFORM</span>
                  <span className="text-primary">DataRay Core</span>
                </div>
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="text-muted-foreground">HEADQUARTERS</span>
                  <span className="text-foreground">Hargeisa, Somaliland</span>
                </div>
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="text-muted-foreground">LOCALIZATION</span>
                  <span className="text-foreground">English / Somali</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">TAGLINE</span>
                  <span className="text-highlight">
                    Technology. Intelligence. Innovation.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
