"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { productsData } from "@/data/products";
import { useLocale } from "@/features/localization/locale-provider";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function ProductSearch() {
  const { locale, t } = useLocale();
  const [query, setQuery] = React.useState("");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return productsData;
    return productsData.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category[locale].toLowerCase().includes(q) ||
        p.tagline[locale].toLowerCase().includes(q)
    );
  }, [query, locale]);

  return (
    <div className="space-y-6">
      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t({
            en: "Search products (e.g. SomBill, SecureScan, HR)...",
            so: "Raadi badeecadaha (tusaale: SomBill, SecureScan, HR)...",
          })}
          className="pl-9"
          aria-label="Search products"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          {t({
            en: "No products matched your search.",
            so: "Wax badeecad ah laguma helin raadintaada.",
          })}
        </p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="group block"
            >
              <Card className="h-full transition-all duration-200 group-hover:border-primary/60 group-hover:-translate-y-0.5">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="secondary">
                      {t(product.category)}
                    </Badge>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                  </div>
                  <CardTitle className="mt-3 text-xl group-hover:text-primary">
                    {product.name}
                  </CardTitle>
                  <CardDescription>{t(product.tagline)}</CardDescription>
                </CardHeader>
                <CardContent>
                  <span className="font-mono text-xs text-primary">
                    {t(product.ctaLabel)} →
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
