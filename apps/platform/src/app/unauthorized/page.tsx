import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center text-foreground">
      <p className="font-mono text-xs uppercase tracking-widest text-highlight">
        401 — Unauthorized
      </p>
      <h1 className="mt-3 text-3xl font-semibold">Authentication Required</h1>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Please sign in with an authorized DataRay Core account to view this
        workspace.
      </p>
      <Link
        href="/login"
        className="mt-6 rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground"
      >
        Sign In
      </Link>
    </main>
  );
}
