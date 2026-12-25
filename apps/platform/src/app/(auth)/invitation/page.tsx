import Link from "next/link";

export default function InvitationPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
      <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 text-center sm:p-8">
        <p className="font-mono text-xs uppercase tracking-widest text-highlight">
          Workspace Invitation
        </p>
        <h1 className="mt-2 text-xl font-semibold">Accept Invitation</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Review your assigned organization and role before activating your
          DataRay Core account.
        </p>
        <Link
          href="/login"
          className="mt-6 inline-flex h-9 items-center rounded-lg bg-primary px-4 text-xs font-medium text-primary-foreground"
        >
          Accept & Sign In
        </Link>
      </div>
    </main>
  );
}
