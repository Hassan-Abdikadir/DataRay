"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/features/localization/locale-provider";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/animations/reveal";

export function CtaSection() {
  const { t } = useLocale();

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-2xl border border-border bg-[#071B2B] px-6 py-14 text-center text-[#EEF7F4] sm:px-12">
            <p className="font-mono text-xs uppercase tracking-widest text-[#C5F36B]">
              DataRay Technologies
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
              {t({
                en: "Ready to Modernize Your Organization's Software?",
                so: "Diyaar ma u tahay inaad casriyeyso nidaamka shirkaddaada?",
              })}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-[#96B3C4] sm:text-base">
              {t({
                en: "Speak with our engineering team about deploying SomBill ERP, SmartLedger, MaamulHR, or custom enterprise systems.",
                so: "La hadal kooxdayada injineerinka si aad u hesho SomBill ERP, SmartLedger, MaamulHR, ama nidaam kuu gaar ah.",
              })}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/contact">
                <Button size="lg" variant="highlight">
                  {t({ en: "Contact Us", so: "Nala Soo Xidhiidh" })}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/products">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-[#193C58] text-[#EEF7F4] hover:bg-[#0C2438]"
                >
                  {t({ en: "Browse Products", so: "Eeg Badeecadaha" })}
                </Button>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
