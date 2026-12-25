import Link from "next/link";
import { DashboardShell } from "@/components/layout/dashboard-shell";

const sections = [
  { href: "/profile/personal-information", label: "Personal Information" },
  { href: "/profile/security", label: "Security Settings" },
  { href: "/profile/sessions", label: "Active Sessions" },
  { href: "/profile/notifications", label: "Notification Preferences" },
  { href: "/profile/preferences", label: "Appearance & Preferences" },
];

export default function ProfilePage() {
  return (
    <DashboardShell role="owner">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">My Profile</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage your personal account, security, active sessions, and
            preferences across DataRay Core.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="rounded-xl border border-border bg-surface p-5 text-sm font-medium text-foreground transition-colors hover:border-highlight/50 hover:text-highlight"
            >
              {s.label} →
            </Link>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}
