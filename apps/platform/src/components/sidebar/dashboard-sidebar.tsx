"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  Boxes,
  Briefcase,
  Bug,
  Building2,
  CalendarCheck,
  CalendarOff,
  CheckSquare,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  FileText,
  FolderKanban,
  GitBranch,
  LayoutDashboard,
  LifeBuoy,
  Map,
  MessageSquare,
  Network,
  Receipt,
  Repeat,
  Rocket,
  ShieldCheck,
  Sparkles,
  Terminal,
  Ticket,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { ROLE_NAVIGATION } from "@/config/navigation";
import { ROLE_DEFINITIONS } from "@/config/roles";
import { usePlatformStore } from "@/stores/platform-store";
import type { DashboardRole } from "@/types/rbac";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  BarChart3,
  BookOpen,
  Boxes,
  Briefcase,
  Bug,
  Building2,
  CalendarCheck,
  CalendarOff,
  CheckSquare,
  CreditCard,
  FileText,
  FolderKanban,
  GitBranch,
  LayoutDashboard,
  LifeBuoy,
  Map,
  MessageSquare,
  Network,
  Receipt,
  Repeat,
  Rocket,
  ShieldCheck,
  Sparkles,
  Terminal,
  Ticket,
  TrendingUp,
  Users,
  Wallet,
};

export function DashboardSidebar({ role }: { role: DashboardRole }) {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = usePlatformStore();
  const groups = ROLE_NAVIGATION[role];
  const roleDef = ROLE_DEFINITIONS[role];

  const [openGroups, setOpenGroups] = React.useState<Record<string, boolean>>({
    overview: true,
  });

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <aside
      className={cn(
        "flex h-screen sticky top-0 flex-col border-r border-border bg-surface transition-all duration-200",
        sidebarCollapsed ? "w-[72px]" : "w-64"
      )}
    >
      {/* Header */}
      <div className="flex h-16 items-center justify-between border-b border-border px-3.5">
        <Link
          href={roleDef.basePath}
          className="flex items-center gap-2.5 overflow-hidden"
        >
          <span className="relative flex h-8 w-8 shrink-0 overflow-hidden rounded-lg border border-highlight/30 bg-[#071B2B]">
            <Image
              src="/branding/dataray-logo.png"
              alt="DataRay Core"
              fill
              sizes="32px"
              className="object-cover object-top scale-125"
            />
          </span>
          {!sidebarCollapsed ? (
            <div className="flex flex-col leading-none">
              <span className="text-sm font-semibold tracking-tight text-foreground">
                DATARAY <span className="text-highlight">CORE</span>
              </span>
              <span className="font-mono text-[10px] text-muted-foreground">
                {roleDef.code} · {roleDef.label.split(" ")[0]}
              </span>
            </div>
          ) : null}
        </Link>

        <button
          type="button"
          onClick={toggleSidebar}
          aria-label="Toggle sidebar"
          className="rounded-md p-1.5 text-muted-foreground hover:bg-surface-elevated hover:text-foreground"
        >
          {sidebarCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2.5 py-4 space-y-1">
        {groups.map((group) => {
          const Icon = ICON_MAP[group.icon] ?? LayoutDashboard;
          const isActiveGroup =
            pathname === group.href ||
            group.items?.some((item) => pathname === item.href);
          const isExpanded = openGroups[group.id] ?? isActiveGroup;

          return (
            <div key={group.id} className="space-y-1">
              <div className="flex items-center">
                <Link
                  href={group.href}
                  className={cn(
                    "flex flex-1 items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors",
                    isActiveGroup
                      ? "bg-primary/15 text-highlight"
                      : "text-muted-foreground hover:bg-surface-elevated hover:text-foreground"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {!sidebarCollapsed ? (
                    <span className="truncate">{group.label}</span>
                  ) : null}
                </Link>
                {!sidebarCollapsed && group.items?.length ? (
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    aria-label={`Toggle ${group.label}`}
                    className="rounded p-1 text-muted-foreground hover:text-foreground"
                  >
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform",
                        isExpanded && "rotate-180"
                      )}
                    />
                  </button>
                ) : null}
              </div>

              {!sidebarCollapsed && isExpanded && group.items ? (
                <div className="ml-4 space-y-0.5 border-l border-border pl-3">
                  {group.items.map((item) => {
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          "block rounded-md px-2 py-1.5 text-xs transition-colors",
                          active
                            ? "bg-surface-elevated font-medium text-highlight"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              ) : null}
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      {!sidebarCollapsed ? (
        <div className="border-t border-border p-3 text-xs">
          <Link
            href="/help"
            className="block rounded-lg bg-surface-elevated px-3 py-2 text-muted-foreground hover:text-foreground"
          >
            Help & Documentation →
          </Link>
        </div>
      ) : null}
    </aside>
  );
}
