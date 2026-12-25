import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function generateStaticParams() {
  return [
    { slug: "full-stack-engineer" },
    { slug: "ai-data-specialist" },
    { slug: "cybersecurity-engineer" },
    { slug: "product-designer" },
  ];
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const roleTitle = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          href="/careers"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Careers
        </Link>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">
          {roleTitle}
        </h1>
        <p className="mt-2 font-mono text-xs text-primary">
          Hargeisa, Somaliland · DataRay Technologies
        </p>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-base">Role Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <p>
              We welcome applications from engineers and specialists passionate
              about building reliable enterprise software.
            </p>
            <Link href="/contact?topic=careers">
              <Button>Apply via Contact Form</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
