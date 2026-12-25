import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center text-foreground">
      <p className="font-mono text-xs uppercase tracking-widest text-highlight">
        404 — Not Found
      </p>
      <h1 className="mt-3 text-3xl font-semibold">Workspace Page Not Found</h1>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground"
      >
        Back to DataRay Core
      </Link>
    </main>
  );
}
