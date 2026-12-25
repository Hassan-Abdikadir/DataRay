"use client";

import Link from "next/link";
import { navigationData } from "@/data/navigation";
import { useLocale } from "@/features/localization/locale-provider";
import { Button } from "@/components/ui/button";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const { t } = useLocale();

  if (!open) return null;

  return (
    <div className="border-t border-border bg-background lg:hidden">
      <div className="mx-auto max-w-7xl space-y-4 px-4 py-6 sm:px-6">
        {navigationData.map((item) => (
          <div key={item.href + item.title.en} className="space-y-2">
            <Link
              href={item.href}
              onClick={onClose}
              className="block text-sm font-semibold text-foreground"
            >
              {t(item.title)}
            </Link>
            {item.children ? (
              <div className="grid grid-cols-1 gap-1.5 border-l border-border pl-3">
                {item.children.map((child) => (
                  <Link
                    key={child.href + child.title.en}
                    href={child.href}
                    onClick={onClose}
                    className="py-1 text-xs text-muted-foreground hover:text-primary"
                  >
                    {t(child.title)}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        ))}
        <div className="pt-2">
          <Link href="/contact" onClick={onClose}>
            <Button className="w-full">
              {t({ en: "Start a Project", so: "Bilow Mashruuc" })}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
