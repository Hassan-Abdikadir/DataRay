"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { NavItem } from "@/types";
import { useLocale } from "@/features/localization/locale-provider";

interface MegaMenuProps {
  item: NavItem;
  onClose: () => void;
}

export function MegaMenu({ item, onClose }: MegaMenuProps) {
  const { t } = useLocale();

  if (!item.children || item.children.length === 0) return null;

  return (
    <div className="absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-3">
      <div className="rounded-xl border border-border bg-popover p-4 shadow-xl">
        <div className="grid grid-cols-2 gap-2">
          {item.children.map((child) => (
            <Link
              key={child.href + child.title.en}
              href={child.href}
              onClick={onClose}
              className="group flex flex-col justify-between rounded-lg p-3 transition-colors hover:bg-muted"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground group-hover:text-primary">
                  {t(child.title)}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              {child.description ? (
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  {t(child.description)}
                </p>
              ) : null}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
