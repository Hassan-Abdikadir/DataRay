import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5 group", className)}
      aria-label="DataRay Technologies Home"
    >
      <span className="relative flex h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-primary/30 bg-[#071B2B] shadow-sm">
        <Image
          src="/logos/dataray-logo.png"
          alt="DataRay Technologies Logo"
          fill
          sizes="36px"
          className="object-cover object-top scale-125 transition-transform duration-200 group-hover:scale-135"
          priority
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-base font-semibold tracking-tight text-foreground">
          Data<span className="text-primary">Ray</span>
        </span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          Technologies
        </span>
      </span>
    </Link>
  );
}
