import Link from "next/link";

export default function ForbiddenPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center text-foreground">
      <p className="font-mono text-xs uppercase tracking-widest text-destructive">
        403 — Forbidden
      </p>
      <h1 className="mt-3 text-3xl font-semibold">Access Restricted</h1>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Your current role does not have permission to access this module.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground"
      >
        Return to Workspaces
      </Link>
    </main>
  );
}
