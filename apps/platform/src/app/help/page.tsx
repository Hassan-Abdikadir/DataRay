import Link from "next/link";
import { DashboardShell } from "@/components/layout/dashboard-shell";

export default function HelpPage() {
  return (
    <DashboardShell role="owner">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">Help Center</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Documentation, platform guides, and support channels for DataRay
            Core.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/help/documentation"
            className="rounded-xl border border-border bg-surface p-5 text-sm font-medium hover:border-highlight/50"
          >
            Platform Documentation →
          </Link>
          <Link
            href="/help/contact"
            className="rounded-xl border border-border bg-surface p-5 text-sm font-medium hover:border-highlight/50"
          >
            Contact Support →
          </Link>
        </div>
      </div>
    </DashboardShell>
  );
}
