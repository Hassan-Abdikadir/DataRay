import Link from "next/link";

export default function TwoFactorPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
      <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 text-center sm:p-8">
        <p className="font-mono text-xs uppercase tracking-widest text-highlight">
          MFA · Two-Factor Auth
        </p>
        <h1 className="mt-2 text-xl font-semibold">
          Two-Factor Authentication
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Enter the 6-digit verification code from your authenticator app.
        </p>
        <Link
          href="/owner"
          className="mt-6 inline-flex h-9 items-center rounded-lg bg-primary px-4 text-xs font-medium text-primary-foreground"
        >
          Verify & Continue
        </Link>
      </div>
    </main>
  );
}
