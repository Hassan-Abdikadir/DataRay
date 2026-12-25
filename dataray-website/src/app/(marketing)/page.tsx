import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center text-foreground">
      <span className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-primary">
        {siteConfig.platformName} · {siteConfig.headquarters}
      </span>
      <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
        {siteConfig.name}
      </h1>
      <p className="mt-3 text-lg text-primary">{siteConfig.tagline}</p>
      <p className="mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">
        {siteConfig.primaryMessage}
      </p>
    </main>
  );
}
