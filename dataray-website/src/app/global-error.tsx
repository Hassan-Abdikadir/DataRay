"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="dark">
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#071B2B] px-6 text-center text-[#EEF7F4]">
        <p className="font-mono text-sm uppercase tracking-widest text-[#35D6A0]">
          Critical Error
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">
          DataRay Technologies
        </h1>
        <p className="mt-4 max-w-md text-sm text-[#96B3C4]">
          A critical error occurred. Please reload or try again.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="mt-8 inline-flex items-center rounded-lg bg-[#35D6A0] px-5 py-2.5 text-sm font-medium text-[#071B2B]"
        >
          Reload
        </button>
      </body>
    </html>
  );
}
