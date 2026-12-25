import Link from "next/link";

function AuthInfoCard({
  code,
  title,
  description,
}: {
  code: string;
  title: string;
  description: string;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
      <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 text-center sm:p-8">
        <p className="font-mono text-xs uppercase tracking-widest text-highlight">
          {code}
        </p>
        <h1 className="mt-2 text-xl font-semibold">{title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">{description}</p>
        <Link
          href="/login"
          className="mt-6 inline-flex h-9 items-center rounded-lg bg-primary px-4 text-xs font-medium text-primary-foreground hover:opacity-90"
        >
          Back to Sign In
        </Link>
      </div>
    </main>
  );
}

export default function ForgotPasswordPage() {
  return (
    <AuthInfoCard
      code="Account Recovery"
      title="Reset Your Password"
      description="Password reset links are issued by DataRay Core Identity when connected to the authentication service."
    />
  );
}
