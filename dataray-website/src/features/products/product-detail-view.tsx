"use client";

import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import type { Product } from "@/types";
import { useLocale } from "@/features/localization/locale-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ProductDetailView({ product }: { product: Product }) {
  const { locale, t } = useLocale();

  return (
    <>
      <section className="border-b border-border bg-card/40 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t({ en: "Back to Products", so: "Ku Noqo Badeecadaha" })}
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Badge variant="default">{t(product.category)}</Badge>
            <Badge variant="secondary" className="uppercase font-mono">
              {product.status}
            </Badge>
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground leading-relaxed sm:text-lg">
            {t(product.description)}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={product.ctaHref}>
              <Button size="lg">{t(product.ctaLabel)}</Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline">
                {t({ en: "Talk to Sales", so: "La Hadal Iibka" })}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <Card>
            <CardHeader>
              <CardTitle>
                {t({ en: "Key Capabilities", so: "Awoodaha Muhiimka ah" })}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {product.features[locale].map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>
                {t({ en: "Organizational Benefits", so: "Faa'iidooyinka Shirkadda" })}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {product.benefits[locale].map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-highlight" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
