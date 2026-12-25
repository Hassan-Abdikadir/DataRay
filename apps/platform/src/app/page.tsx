import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { ALL_ROLES } from "@/config/roles";

export default function PlatformEntryPage() {
  return (
    <main className="min-h-screen bg-background px-4 py-12 text-foreground sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-border pb-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="relative flex h-11 w-11 overflow-hidden rounded-xl border border-highlight/30 bg-[#071B2B]">
              <Image
                src="/branding/dataray-logo.png"
                alt="DataRay Core"
                fill
                sizes="44px"
                className="object-cover object-top scale-125"
              />
            </span>
            <div>
              <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
                DATARAY <span className="text-highlight">CORE</span>
              </h1>
              <p className="font-mono text-xs text-muted-foreground">
                One Platform. Multiple Operations. Unified Intelligence.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-xs font-medium text-primary-foreground hover:opacity-90"
            >
              <ShieldCheck className="h-4 w-4" />
              Sign In
            </Link>
          </div>
        </div>

        <div className="mt-8">
          <p className="font-mono text-xs uppercase tracking-widest text-highlight">
            Role-Based Access Control (8 Workspaces)
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ALL_ROLES.map((role) => (
              <Link
                key={role.id}
                href={role.basePath}
                className="group rounded-xl border border-border bg-surface p-5 transition-all hover:border-highlight/60 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-full border px-2 py-0.5 font-mono text-[10px] ${role.badgeColor}`}
                  >
                    {role.code}
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-highlight" />
                </div>
                <h2 className="mt-3 text-base font-semibold text-foreground group-hover:text-highlight">
                  {role.label}
                </h2>
                <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                  {role.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
