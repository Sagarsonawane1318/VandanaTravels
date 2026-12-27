import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const inputClass =
  "w-full min-h-13 rounded-2xl border border-electric/45 bg-page/60 px-4 text-base text-ink placeholder:text-muted/70 transition-[border-color,box-shadow] duration-300 hover:border-electric/45 focus:border-cyan focus:shadow-[0_0_0_4px_rgb(0_200_255/0.14)] focus:outline-none aria-invalid:border-danger/70";

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}

/** Inputs inside should set id, aria-invalid and aria-describedby={`${id}-error`}. */
export function Field({ id, label, required, error, className, children }: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm font-medium text-slate">
        {label}{" "}
        {required ? <span aria-hidden className="text-accent">*</span> : <span className="font-normal text-muted">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
