"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const portfolioStatusData = [
  { stage: "Live", count: 6 },
  { stage: "Beta", count: 1 },
  { stage: "In Dev", count: 0 },
  { stage: "Planning", count: 0 },
];

export function OwnerAnalyticsChart() {
  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-foreground">
            Product Portfolio Lifecycle
          </h3>
          <p className="text-xs text-muted-foreground">
            Current distribution across DataRay Technologies product stages
          </p>
        </div>
        <span className="rounded-full border border-highlight/30 bg-highlight/10 px-2.5 py-0.5 font-mono text-[10px] text-highlight">
          7 Products
        </span>
      </div>

      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={portfolioStatusData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#23384A" />
            <XAxis
              dataKey="stage"
              stroke="#94A3B8"
              fontSize={12}
              tickLine={false}
            />
            <YAxis
              stroke="#94A3B8"
              fontSize={12}
              tickLine={false}
              allowDecimals={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#0D1B2A",
                borderColor: "#23384A",
                borderRadius: "8px",
                color: "#F1F5F9",
                fontSize: "12px",
              }}
            />
            <Bar dataKey="count" fill="#35D6A0" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
