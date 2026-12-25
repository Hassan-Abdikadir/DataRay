"use client";

import * as React from "react";
import { isApiConfigured } from "@/lib/api-client";

const WORKFLOW_COLUMNS = [
  "BACKLOG",
  "TODO",
  "IN_PROGRESS",
  "IN_REVIEW",
  "TESTING",
  "COMPLETED",
  "BLOCKED",
] as const;

type TaskStatus = (typeof WORKFLOW_COLUMNS)[number];

interface KanbanTask {
  id: string;
  title: string;
  priority: string;
  status: TaskStatus;
}

export default function DeveloperKanbanBoardPage() {
  const [tasks, setTasks] = React.useState<KanbanTask[]>([]);
  const [notice, setNotice] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!isApiConfigured()) {
      setNotice(
        "Connect NEXT_PUBLIC_API_URL to load live engineering tasks from DataRay Core API."
      );
      return;
    }

    const token = window.localStorage.getItem("dataray_token");
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/tasks`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
      .then((r) => (r.ok ? r.json() : []))
      .then((data: KanbanTask[]) => setTasks(Array.isArray(data) ? data : []))
      .catch(() => setNotice("Unable to reach DataRay Core tasks endpoint."));
  }, []);

  const moveTask = async (id: string, nextStatus: TaskStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: nextStatus } : t))
    );

    if (!isApiConfigured()) return;
    const token = window.localStorage.getItem("dataray_token");
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/tasks/${id}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ status: nextStatus }),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex rounded-full border border-sky-400/40 bg-sky-400/10 px-2.5 py-0.5 font-mono text-[11px] text-sky-400">
          04 · Developer Engineering Workflow
        </span>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">
          Kanban Board
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Backlog → To Do → In Progress → In Review → Testing → Completed / Blocked
        </p>
      </div>

      {notice ? (
        <div className="rounded-xl border border-border bg-surface p-4 text-xs text-muted-foreground">
          {notice}
        </div>
      ) : null}

      <div className="grid gap-4 overflow-x-auto pb-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
        {WORKFLOW_COLUMNS.map((col) => {
          const colTasks = tasks.filter((t) => t.status === col);
          return (
            <div
              key={col}
              className="min-w-[220px] rounded-xl border border-border bg-surface p-3"
            >
              <div className="mb-3 flex items-center justify-between border-b border-border pb-2">
                <span className="font-mono text-[11px] font-semibold text-foreground">
                  {col.replace(/_/g, " ")}
                </span>
                <span className="rounded bg-surface-elevated px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                  {colTasks.length}
                </span>
              </div>

              <div className="space-y-2.5">
                {colTasks.length === 0 ? (
                  <p className="py-4 text-center text-[11px] text-muted-foreground">
                    No tasks
                  </p>
                ) : (
                  colTasks.map((task) => (
                    <div
                      key={task.id}
                      className="rounded-lg border border-border bg-surface-elevated p-3 space-y-2"
                    >
                      <p className="text-xs font-medium text-foreground">
                        {task.title}
                      </p>
                      <select
                        value={task.status}
                        onChange={(e) =>
                          moveTask(task.id, e.target.value as TaskStatus)
                        }
                        className="h-7 w-full rounded border border-border bg-background px-2 font-mono text-[10px]"
                      >
                        {WORKFLOW_COLUMNS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt.replace(/_/g, " ")}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
