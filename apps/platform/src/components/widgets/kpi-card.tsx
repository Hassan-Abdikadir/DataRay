import * as React from "react";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  title: string;
  value: string;
  hint?: string;
  accent?: "default" | "highlight" | "lime";
  className?: string;
}

export function KpiCard({
  title,
  value,
  hint,
  accent = "default",
  className,
}: KpiCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-surface p-5 transition-colors hover:border-highlight/40",
        className
      )}
    >
      <p className="text-xs font-medium text-muted-foreground">{title}</p>
      <p
        className={cn(
          "mt-2 text-2xl font-semibold tracking-tight",
          accent === "highlight" && "text-highlight",
          accent === "lime" && "text-accent",
          accent === "default" && "text-foreground"
        )}
      >
        {value}
      </p>
      {hint ? (
        <p className="mt-1.5 font-mono text-[11px] text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
