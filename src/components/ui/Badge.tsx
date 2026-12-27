import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-xs text-slate", className)}>
      {children}
    </span>
  );
}
