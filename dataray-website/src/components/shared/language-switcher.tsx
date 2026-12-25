"use client";

import { Globe } from "lucide-react";
import { useLocale } from "@/features/localization/locale-provider";
import { Button } from "@/components/ui/button";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setLocale(locale === "en" ? "so" : "en")}
      aria-label="Switch language"
      className="gap-1.5 font-mono text-xs uppercase"
    >
      <Globe className="h-3.5 w-3.5 text-primary" />
      {locale === "en" ? "EN" : "SO"}
    </Button>
  );
}
