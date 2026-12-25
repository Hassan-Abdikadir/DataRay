"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ALL_ROLES } from "@/config/roles";
import { apiLogin, isApiConfigured } from "@/lib/api-client";
import type { DashboardRole } from "@/types/rbac";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = React.useState<DashboardRole>("owner");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isApiConfigured()) {
        const result = await apiLogin(email, password);
        if (result) {
          document.cookie = `dataray_token=${result.accessToken}; path=/; SameSite=Lax`;
          window.localStorage.setItem("dataray_token", result.accessToken);
        }
      }
      router.push(`/${role}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12 text-foreground">
      <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-xl sm:p-8">
        <div className="flex items-center gap-3">
          <span className="relative flex h-9 w-9 overflow-hidden rounded-lg border border-highlight/30 bg-[#071B2B]">
            <Image
              src="/branding/dataray-logo.png"
              alt="DataRay Core"
              fill
              sizes="36px"
              className="object-cover object-top scale-125"
            />
          </span>
          <div>
            <h1 className="text-lg font-semibold">Sign in to DataRay Core</h1>
            <p className="font-mono text-[11px] text-muted-foreground">
              Single Identity · Multi-Organization
            </p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@dataray.so"
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm focus:outline-none focus:ring-1 focus:ring-highlight"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm focus:outline-none focus:ring-1 focus:ring-highlight"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">
              Workspace Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as DashboardRole)}
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm focus:outline-none focus:ring-1 focus:ring-highlight"
            >
              {ALL_ROLES.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.code} · {r.label}
                </option>
              ))}
            </select>
          </div>

          {error ? (
            <p className="text-xs text-destructive">{error}</p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="h-10 w-full rounded-lg bg-primary text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Continue to Workspace"}
          </button>
        </form>

        <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
          <Link href="/forgot-password" className="hover:text-highlight">
            Forgot password?
          </Link>
          <Link href="/two-factor" className="hover:text-highlight">
            MFA Verification
          </Link>
        </div>
      </div>
    </main>
  );
}
