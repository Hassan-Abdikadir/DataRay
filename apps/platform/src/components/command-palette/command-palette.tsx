"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { ROLE_NAVIGATION } from "@/config/navigation";
import { usePlatformStore } from "@/stores/platform-store";
import type { DashboardRole } from "@/types/rbac";

export function CommandPalette({ role }: { role: DashboardRole }) {
  const router = useRouter();
  const { commandOpen, setCommandOpen } = usePlatformStore();
  const [query, setQuery] = React.useState("");

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen(!commandOpen);
      } else if (e.key === "Escape") {
        setCommandOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [commandOpen, setCommandOpen]);

  const items = React.useMemo(() => {
    const roleGroups = ROLE_NAVIGATION[role];
    const flat: { label: string; group: string; href: string }[] = [];
    for (const g of roleGroups) {
      if (g.items) {
        for (const sub of g.items) {
          flat.push({ label: sub.label, group: g.label, href: sub.href });
        }
      }
    }
    flat.push(
      { label: "My Profile", group: "Global", href: "/profile" },
      { label: "Security Settings", group: "Global", href: "/profile/security" },
      { label: "Help Center", group: "Global", href: "/help" }
    );
    const q = query.trim().toLowerCase();
    if (!q) return flat.slice(0, 12);
    return flat.filter(
      (i) =>
        i.label.toLowerCase().includes(q) || i.group.toLowerCase().includes(q)
    );
  }, [role, query]);

  if (!commandOpen) return null;

  return (
    <div
      role="dialog"
      aria-label="Command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-24 backdrop-blur-sm"
      onClick={() => setCommandOpen(false)}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to page or module..."
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setCommandOpen(false)}
            className="rounded p-1 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {items.length === 0 ? (
            <p className="p-4 text-center text-xs text-muted-foreground">
              No matching pages found.
            </p>
          ) : (
            items.map((item) => (
              <button
                key={item.href + item.label}
                type="button"
                onClick={() => {
                  setCommandOpen(false);
                  setQuery("");
                  router.push(item.href);
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs hover:bg-surface-elevated"
              >
                <span className="font-medium text-foreground">{item.label}</span>
                <span className="font-mono text-[10px] text-muted-foreground">
                  {item.group}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
