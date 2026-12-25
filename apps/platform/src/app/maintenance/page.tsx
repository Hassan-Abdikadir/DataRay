export default function MaintenancePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center text-foreground">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">
        Scheduled Maintenance
      </p>
      <h1 className="mt-3 text-3xl font-semibold">DataRay Core Maintenance</h1>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        We are performing scheduled infrastructure updates. Please check back
        shortly.
      </p>
    </main>
  );
}
