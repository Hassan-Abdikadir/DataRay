"use client";

import { faqsData } from "@/data/faqs";
import { useLocale } from "@/features/localization/locale-provider";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FaqPage() {
  const { t } = useLocale();

  return (
    <>
      <PageHeader
        eyebrow={{ en: "FAQ", so: "Su'aalaha Badan" }}
        title={{
          en: "Frequently Asked Questions",
          so: "Su'aalaha Inta Badan La Isweydiiyo",
        }}
        description={{
          en: "Clear answers about DataRay Technologies, DataRay Core, and our product portfolio.",
          so: "Jawaabo cad oo ku saabsan DataRay Technologies, DataRay Core, iyo badeecadahayaga.",
        }}
      />
      <section className="py-16">
        <div className="mx-auto max-w-4xl space-y-4 px-4 sm:px-6">
          {faqsData.map((faq) => (
            <Card key={faq.question.en}>
              <CardHeader>
                <CardTitle className="text-base">{t(faq.question)}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t(faq.answer)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
