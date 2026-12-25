"use client";

import Link from "next/link";
import { ArrowRight, Layers, ShieldCheck, Cpu } from "lucide-react";
import { companyData } from "@/data/company";
import { useLocale } from "@/features/localization/locale-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/animations/reveal";

export function HeroSection() {
  const { t } = useLocale();

  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(53,214,160,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(53,214,160,0.06)_1px,transparent_1px)] bg-[size:64px_64px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <Reveal>
          <Badge variant="highlight">{t(companyData.hero.badge)}</Badge>

          <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {t(companyData.hero.title)}
          </h1>

          <p className="mt-6 max-w-2xl text-base text-muted-foreground leading-relaxed sm:text-lg">
            {t(companyData.hero.subtitle)}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/products">
              <Button size="lg">
                {t(companyData.hero.primaryCta)}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline">
                {t(companyData.hero.secondaryCta)}
              </Button>
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-16 grid gap-4 border-t border-border pt-8 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <Layers className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  DataRay Core
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {t({
                    en: "Centralized multi-organization & identity architecture.",
                    so: "Qaab-dhismeedka dhexe ee hay'adaha iyo aqoonsiga.",
                  })}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Cpu className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  {t({ en: "7 Specialized Products", so: "7 Badeecado Gaar ah" })}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {t({
                    en: "ERP, accounting, HR, queue, security & engineering education.",
                    so: "ERP, xisaabaad, HR, safaf, amni & waxbarasho farsamo.",
                  })}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  {t({ en: "Enterprise Security", so: "Amniga Shirkadaha" })}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {t({
                    en: "Strict RBAC, tenant isolation & server-side validation.",
                    so: "Xakamaynta awoodaha, kala saarista xogta & xaqiijinta server-ka.",
                  })}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
