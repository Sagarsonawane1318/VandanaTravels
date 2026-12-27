import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Magnetic } from "@/components/animations/Magnetic";

const variants = {
  primary:
    "bg-linear-to-r from-accent to-[#1169ea] text-white shadow-[0_10px_26px_-12px_rgb(10_86_208/0.6)] hover:shadow-[0_14px_34px_-10px_rgb(10_86_208/0.75)]",
  secondary: "glass text-ink hover:border-electric/45 hover:bg-card",
};

const styles = (variant: keyof typeof variants, className?: string) =>
  cn(
    "group/button inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-6 text-[0.95rem] font-semibold transition-[box-shadow,background-color,border-color,opacity] duration-300 disabled:opacity-60",
    variants[variant],
    className,
  );

const Arrow = () => (
  <ArrowRight aria-hidden className="size-4 transition-transform duration-300 ease-out-soft group-hover/button:translate-x-1" />
);

interface Shared {
  variant?: keyof typeof variants;
  arrow?: boolean;
  children: ReactNode;
}

interface ButtonLinkProps extends Shared, Omit<ComponentProps<typeof Link>, "children"> {
  /** Stretch to the container: always, or only on phones. */
  fill?: "always" | "phone";
}

export function ButtonLink({ variant = "primary", arrow, fill, className, children, ...props }: ButtonLinkProps) {
  return (
    <Magnetic className={cn(fill === "always" && "w-full", fill === "phone" && "max-[479px]:w-full")}>
      <Link className={cn(styles(variant, className), "w-full")} {...props}>
        {children}
        {arrow && <Arrow />}
      </Link>
    </Magnetic>
  );
}

export function Button({ variant = "primary", arrow, className, children, type = "button", ...props }: Shared & ComponentProps<"button">) {
  return (
    <button type={type} className={styles(variant, className)} {...props}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}
