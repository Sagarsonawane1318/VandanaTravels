import { cn } from "@/lib/utils";

/** Two road edges converging into a V, with the centre line running through. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden className={className}>
      <path pathLength={1} d="M3 6h5.5L16 25" stroke="#0a56d0" strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round" />
      <path pathLength={1} d="M29 6h-5.5L16 25" stroke="#00a5e6" strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M16 5.5v3M16 12v3.4" stroke="#0a1730" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5 font-display text-lg leading-none font-semibold tracking-tight", className)}>
      <LogoMark className="size-8 shrink-0" />
      <span>
        Vandana<span className="font-normal text-slate"> Travels</span>
      </span>
    </span>
  );
}
