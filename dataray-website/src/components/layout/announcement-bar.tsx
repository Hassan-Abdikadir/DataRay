"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { companyData } from "@/data/company";
import { useLocale } from "@/features/localization/locale-provider";

export function AnnouncementBar() {
  const { t } = useLocale();

  return (
    <div className="border-b border-border bg-[#071B2B] text-[#EEF7F4]">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-xs sm:px-6">
        <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C5F36B]" />
        <span className="truncate">{t(companyData.announcement)}</span>
        <Link
          href="/products/dataray"
          className="inline-flex shrink-0 items-center gap-1 font-medium text-[#35D6A0] hover:underline"
        >
          {t({ en: "Learn more", so: "Faahfaahin" })}
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}
