"use client";

import { useLocale } from "@/features/localization/locale-provider";
import type { LocalizedText } from "@/types";
import { Badge } from "@/components/ui/badge";

interface PageHeaderProps {
  eyebrow: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  const { t } = useLocale();

  return (
    <section className="border-b border-border bg-card/40 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Badge variant="default">{t(eyebrow)}</Badge>
        <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          {t(title)}
        </h1>
        <p className="mt-4 max-w-2xl text-base text-muted-foreground leading-relaxed sm:text-lg">
          {t(description)}
        </p>
      </div>
    </section>
  );
}
