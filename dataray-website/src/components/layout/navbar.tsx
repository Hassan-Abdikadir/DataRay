"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { navigationData } from "@/data/navigation";
import { useLocale } from "@/features/localization/locale-provider";
import { BrandLogo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { Button } from "@/components/ui/button";
import { MegaMenu } from "./mega-menu";
import { MobileMenu } from "./mobile-menu";

export function Navbar() {
  const { t } = useLocale();
  const [activeMenu, setActiveMenu] = React.useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo />

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navigationData.map((item) => {
            const hasChildren = Boolean(item.children?.length);
            const isOpen = activeMenu === item.title.en;

            return (
              <div
                key={item.href + item.title.en}
                className="relative"
                onMouseEnter={() =>
                  hasChildren ? setActiveMenu(item.title.en) : setActiveMenu(null)
                }
                onMouseLeave={() => setActiveMenu(null)}
              >
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {t(item.title)}
                  {hasChildren ? (
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        isOpen ? "rotate-180 text-primary" : ""
                      }`}
                    />
                  ) : null}
                </Link>

                {hasChildren && isOpen ? (
                  <MegaMenu item={item} onClose={() => setActiveMenu(null)} />
                ) : null}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          <LanguageSwitcher />
          <ThemeToggle />
          <Link href="/contact" className="hidden sm:inline-flex">
            <Button size="sm">
              {t({ en: "Get Started", so: "Bilow Hadda" })}
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
