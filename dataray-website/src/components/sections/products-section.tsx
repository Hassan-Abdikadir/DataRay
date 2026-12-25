"use client";

import Link from "next/link";
import { useLocale } from "@/features/localization/locale-provider";
import { SectionHeading } from "@/components/typography/section-heading";
import { ProductSearch } from "@/features/search/product-search";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/animations/reveal";

export function ProductsSection() {
  const { t } = useLocale();

  return (
    <section className="border-b border-border py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow={t({ en: "Product Portfolio", so: "Badeecadaha" })}
              title={t({
                en: "Purpose-Built Software Products",
                so: "Badeecado Software oo Loogu Talagalay Shaqooyin Gaar ah",
              })}
              description={t({
                en: "Explore our suite of enterprise applications, security diagnostics, and engineering education.",
                so: "Sahami nidaamyadayada ganacsiga, amniga, iyo waxbarashada injineerinka.",
              })}
            />
            <Link href="/products" className="shrink-0">
              <Button variant="outline">
                {t({ en: "View All Products", so: "Eeg Dhammaan" })}
              </Button>
            </Link>
          </div>
        </Reveal>

        <div className="mt-10">
          <ProductSearch />
        </div>
      </div>
    </section>
  );
}
