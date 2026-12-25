"use client";

import * as React from "react";
import Link from "next/link";
import { useLocale } from "@/features/localization/locale-provider";
import { Button } from "@/components/ui/button";

const CONSENT_KEY = "dataray-cookie-consent";

export function CookieConsent() {
  const { t } = useLocale();
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const saved = window.localStorage.getItem(CONSENT_KEY);
    if (!saved) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const handleChoice = (choice: "essential" | "all") => {
    window.localStorage.setItem(CONSENT_KEY, choice);
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed bottom-4 right-4 z-50 max-w-sm rounded-xl border border-border bg-card p-4 shadow-lg"
    >
      <p className="text-sm font-medium text-foreground">
        {t({
          en: "Privacy & Cookie Preferences",
          so: "Asturnaanta & Xulashada Cookies",
        })}
      </p>
      <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
        {t({
          en: "We use essential cookies to remember your theme and language preferences.",
          so: "Waxaan isticmaalnaa cookies aasaasi ah si aan u xasuusano luuqadda iyo muuqaalka aad dooratay.",
        })}{" "}
        <Link href="/privacy" className="text-primary underline">
          {t({ en: "Privacy Policy", so: "Siyaasadda Asturnaanta" })}
        </Link>
      </p>
      <div className="mt-3 flex items-center gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => handleChoice("essential")}
        >
          {t({ en: "Essential Only", so: "Aasaasiga Keliya" })}
        </Button>
        <Button size="sm" onClick={() => handleChoice("all")}>
          {t({ en: "Accept All", so: "Oggolow Dhammaan" })}
        </Button>
      </div>
    </div>
  );
}
