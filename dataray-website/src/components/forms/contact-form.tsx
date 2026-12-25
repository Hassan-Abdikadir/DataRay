"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { contactSchema, type ContactFormValues } from "@/lib/validation";
import { useLocale } from "@/features/localization/locale-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const { t } = useLocale();
  const [submitted, setSubmitted] = React.useState(false);
  const [serverError, setServerError] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      organization: "",
      topic: "Product Demo",
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (!res.ok) {
      setServerError(
        t({
          en: "Please check your details and try again.",
          so: "Fadlan hubi xogtaada oo isku day mar kale.",
        })
      );
      return;
    }

    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-primary/40 bg-card p-6 text-center">
        <CheckCircle2 className="mx-auto h-8 w-8 text-primary" />
        <h3 className="mt-3 text-lg font-semibold text-foreground">
          {t({ en: "Inquiry Received", so: "Fariintaada Waa La Helay" })}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          {t({
            en: "Thank you for contacting DataRay Technologies. Our team will respond shortly.",
            so: "Waad ku mahadsan tahay la xidhiidhka DataRay Technologies. Kooxdayadu way kula soo xidhiidhi doontaa.",
          })}
        </p>
        <Button
          variant="outline"
          size="sm"
          className="mt-4"
          onClick={() => setSubmitted(false)}
        >
          {t({ en: "Send another message", so: "Dir fariin kale" })}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-foreground">
            {t({ en: "Full Name", so: "Magaca oo Buuxa" })}
          </label>
          <Input {...register("fullName")} placeholder="Hassan Abdikadir" />
          {errors.fullName ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.fullName.message}
            </p>
          ) : null}
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-foreground">
            {t({ en: "Work Email", so: "Email-ka Shaqada" })}
          </label>
          <Input
            type="email"
            {...register("email")}
            placeholder="name@company.com"
          />
          {errors.email ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.email.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-foreground">
            {t({ en: "Organization (Optional)", so: "Shirkadda (Ikhtiyaari)" })}
          </label>
          <Input {...register("organization")} placeholder="Organization name" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-foreground">
            {t({ en: "Topic", so: "Mawduuca" })}
          </label>
          <Input {...register("topic")} placeholder="Product Demo / Custom Engineering" />
          {errors.topic ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.topic.message}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-foreground">
          {t({ en: "Message", so: "Fariinta" })}
        </label>
        <Textarea
          {...register("message")}
          placeholder={t({
            en: "Tell us about your project, product interest, or timeline...",
            so: "Noo sheeg mashruucaaga ama badeecada aad danaynayso...",
          })}
        />
        {errors.message ? (
          <p className="mt-1 text-xs text-destructive">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      {serverError ? (
        <p className="text-xs text-destructive">{serverError}</p>
      ) : null}

      <Button type="submit" size="lg" disabled={isSubmitting}>
        {isSubmitting
          ? t({ en: "Sending...", so: "Diraya..." })
          : t({ en: "Submit Inquiry", so: "Dir Fariinta" })}
      </Button>
    </form>
  );
}
