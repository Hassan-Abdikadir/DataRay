import Link from "next/link";

export default function VerifyEmailPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
      <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 text-center sm:p-8">
        <p className="font-mono text-xs uppercase tracking-widest text-highlight">
          Verification
        </p>
        <h1 className="mt-2 text-xl font-semibold">Verify Your Email</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Email verification confirms your DataRay Core identity before
          granting workspace access.
        </p>
        <Link
          href="/login"
          className="mt-6 inline-flex h-9 items-center rounded-lg bg-primary px-4 text-xs font-medium text-primary-foreground"
        >
          Back to Sign In
        </Link>
      </div>
    </main>
  );
}
