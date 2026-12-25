import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DevelopersPage() {
  return (
    <>
      <PageHeader
        eyebrow={{ en: "Developers", so: "Horumariyayaasha" }}
        title={{
          en: "Architecture & Integration Boundaries",
          so: "Qaab-Dhismeedka & Isku-Xidhka API",
        }}
        description={{
          en: "Technical foundations for integrating with the DataRay Core platform, API keys, webhooks, and SDK boundaries.",
          so: "Aasaaska farsamo ee ku xidhista DataRay Core, API keys, iyo webhooks.",
        }}
      />
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          <Card>
            <CardHeader>
              <CardTitle>REST & Webhook Contracts</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Strongly typed JSON contracts validated with Zod and OpenAPI
              schemas across DataRay Core services.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Multi-Organization Auth</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Single identity with scoped organization memberships and granular
              role-based permissions.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Core Bridge Boundary</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Clean service boundary in{" "}
              <code className="font-mono text-xs text-primary">
                src/config/core-bridge.ts
              </code>{" "}
              for connecting standalone apps to DataRay Core.
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
