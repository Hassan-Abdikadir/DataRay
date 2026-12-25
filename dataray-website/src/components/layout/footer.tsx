"use client";

import * as React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { useLocale } from "@/features/localization/locale-provider";
import { BrandLogo } from "@/components/shared/logo";
import { productsData } from "@/data/products";

export function Footer() {
  const { t } = useLocale();
  const [year, setYear] = React.useState(2026);

  React.useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-border bg-card text-card-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <BrandLogo />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground leading-relaxed">
              {t({
                en: "Engineering the future through intelligent technology. Headquartered in Hargeisa, Somaliland.",
                so: "Dhismaha mustaqbalka iyadoo loo marayo teknoolajiyad casri ah. Xarunta dhexe: Hargeysa, Somaliland.",
              })}
            </p>
            <p className="mt-4 font-mono text-xs text-primary">
              {siteConfig.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              {t({ en: "Company", so: "Shirkadda" })}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/about" className="hover:text-primary">
                  {t({ en: "About Us", so: "Nagu Saabsan" })}
                </Link>
              </li>
              <li>
                <Link href="/about/our-story" className="hover:text-primary">
                  {t({ en: "Our Story", so: "Sheekadeena" })}
                </Link>
              </li>
              <li>
                <Link href="/about/vision-mission" className="hover:text-primary">
                  {t({ en: "Vision & Mission", so: "Aragtida & Himilada" })}
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-primary">
                  {t({ en: "Careers", so: "Shaqooyinka" })}
                </Link>
              </li>
              <li>
                <Link href="/partners" className="hover:text-primary">
                  {t({ en: "Partners", so: "Shuraakada" })}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              {t({ en: "Products", so: "Badeecadaha" })}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {productsData.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="hover:text-primary"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              {t({ en: "Resources & Legal", so: "Ilaha & Sharciga" })}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/developers" className="hover:text-primary">
                  {t({ en: "Developers", so: "Horumariyayaasha" })}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-primary">
                  {t({ en: "Blog", so: "Blog-ga" })}
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="hover:text-primary">
                  {t({ en: "Case Studies", so: "Daraasadaha" })}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-primary">
                  {t({ en: "Privacy Policy", so: "Siyaasadda Asturnaanta" })}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-primary">
                  {t({ en: "Terms of Service", so: "Shuruudaha Adeegga" })}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {year} {siteConfig.name}.{" "}
            {t({ en: "All rights reserved.", so: "Dhammaan xuquuqdu way dhowran tahay." })}
          </p>
          <p className="font-mono">
            {siteConfig.headquarters} · {siteConfig.platformName}
          </p>
        </div>
      </div>
    </footer>
  );
}
