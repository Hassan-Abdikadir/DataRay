"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import type { DashboardRole } from "@/types/rbac";
import { DashboardSidebar } from "@/components/sidebar/dashboard-sidebar";
import { DashboardTopbar } from "@/components/navbar/dashboard-topbar";
import { CommandPalette } from "@/components/command-palette/command-palette";

export function DashboardShell({
  role,
  children,
}: {
  role: DashboardRole;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <DashboardSidebar role={role} />
      <div className="flex flex-1 flex-col min-w-0">
        <DashboardTopbar role={role} />

        {/* Breadcrumbs */}
        <div className="border-b border-border bg-surface/40 px-4 py-2 sm:px-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground"
          >
            <Link href={`/${role}`} className="hover:text-highlight">
              DataRay Core
            </Link>
            {segments.map((seg, idx) => {
              const href = "/" + segments.slice(0, idx + 1).join("/");
              const isLast = idx === segments.length - 1;
              return (
                <React.Fragment key={href}>
                  <ChevronRight className="h-3 w-3" />
                  {isLast ? (
                    <span className="capitalize text-foreground">
                      {seg.replace(/-/g, " ")}
                    </span>
                  ) : (
                    <Link
                      href={href}
                      className="capitalize hover:text-highlight"
                    >
                      {seg.replace(/-/g, " ")}
                    </Link>
                  )}
                </React.Fragment>
              );
            })}
          </nav>
        </div>

        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
      <CommandPalette role={role} />
    </div>
  );
}
