import Link from "next/link";
import { Plus } from "lucide-react";
import { KpiCard } from "@/components/widgets/kpi-card";
import { DataTable, type ColumnDef } from "@/components/tables/data-table";
import { ROLE_DEFINITIONS } from "@/config/roles";
import type { DashboardRole } from "@/types/rbac";

export interface SectionKpi {
  title: string;
  value: string;
  hint?: string;
  accent?: "default" | "highlight" | "lime";
}

interface RoleSectionViewProps {
  role: DashboardRole;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  kpis?: SectionKpi[];
  tableTitle?: string;
  columns?: ColumnDef<Record<string, string | number>>[];
  rows?: Record<string, string | number>[];
}

export function RoleSectionView({
  role,
  title,
  description,
  actionLabel,
  actionHref,
  kpis = [],
  tableTitle,
  columns = [
    { key: "name", header: "Record" },
    { key: "category", header: "Category" },
    { key: "status", header: "Status" },
    { key: "updatedAt", header: "Updated" },
  ],
  rows = [],
}: RoleSectionViewProps) {
  const roleDef = ROLE_DEFINITIONS[role];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${roleDef.badgeColor}`}
          >
            {roleDef.code} · {roleDef.label}
          </span>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
            {title}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>

        {actionLabel && actionHref ? (
          <Link
            href={actionHref}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Plus className="h-3.5 w-3.5" />
            {actionLabel}
          </Link>
        ) : null}
      </div>

      {kpis.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi) => (
            <KpiCard key={kpi.title} {...kpi} />
          ))}
        </div>
      ) : null}

      <DataTable
        title={tableTitle || `${title} Records`}
        columns={columns}
        rows={rows}
      />
    </div>
  );
}
