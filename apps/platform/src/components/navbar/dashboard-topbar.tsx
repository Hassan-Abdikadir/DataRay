"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, Globe, Moon, Search, Sun, User } from "lucide-react";
import { useTheme } from "next-themes";
import { ALL_ROLES } from "@/config/roles";
import { usePlatformStore } from "@/stores/platform-store";
import type { DashboardRole } from "@/types/rbac";

export function DashboardTopbar({ role }: { role: DashboardRole }) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const { locale, toggleLocale, setCommandOpen } = usePlatformStore();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-surface/90 px-4 backdrop-blur-md sm:px-6">
      {/* Global Search / Command Palette trigger */}
      <button
        type="button"
        onClick={() => setCommandOpen(true)}
        className="flex w-full max-w-sm items-center justify-between rounded-lg border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-highlight/50 hover:text-foreground"
      >
        <span className="flex items-center gap-2">
          <Search className="h-3.5 w-3.5" />
          Search DataRay Core...
        </span>
        <kbd className="hidden rounded border border-border bg-surface-elevated px-1.5 py-0.5 font-mono text-[10px] sm:inline-block">
          Ctrl+K
        </kbd>
      </button>

      {/* Right controls */}
      <div className="flex items-center gap-2">
        {/* Role Workspace Switcher */}
        <select
          aria-label="Switch dashboard role"
          value={role}
          onChange={(e) => router.push(`/${e.target.value}`)}
          className="hidden h-8 rounded-lg border border-border bg-background px-2.5 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-highlight md:block"
        >
          {ALL_ROLES.map((r) => (
            <option key={r.id} value={r.id}>
              {r.code} · {r.label}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={toggleLocale}
          className="inline-flex h-8 items-center gap-1 rounded-lg border border-border px-2.5 font-mono text-xs uppercase text-muted-foreground hover:bg-surface-elevated hover:text-foreground"
          title="Switch language"
        >
          <Globe className="h-3.5 w-3.5 text-highlight" />
          {locale}
        </button>

        {mounted ? (
          <button
            type="button"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            aria-label="Toggle theme"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-surface-elevated hover:text-foreground"
          >
            {resolvedTheme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        ) : null}

        <Link
          href="/profile/notifications"
          aria-label="Notifications"
          className="relative inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-surface-elevated hover:text-foreground"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
        </Link>

        <Link
          href="/profile"
          className="inline-flex h-8 items-center gap-2 rounded-lg border border-border bg-surface-elevated px-2.5 text-xs font-medium text-foreground hover:border-highlight/50"
        >
          <User className="h-3.5 w-3.5 text-highlight" />
          <span className="hidden sm:inline">Profile</span>
        </Link>
      </div>
    </header>
  );
}
