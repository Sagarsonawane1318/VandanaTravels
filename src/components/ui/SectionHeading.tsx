import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  description?: string;
  /** "split" places the description beside the heading on wide screens. */
  layout?: "stack" | "split" | "center";
  className?: string;
}

export function SectionHeading({ title, description, layout = "stack", className }: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        layout === "split" && "lg:flex-row lg:items-end lg:justify-between lg:gap-16",
        layout === "center" && "items-center text-center",
        className,
      )}
    >
      <TextReveal
        as="h2"
        text={title}
        className="max-w-[18ch] text-[clamp(2rem,1.3rem+2.9vw,3.75rem)] leading-[1.05]"
      />
      {description && (
        <Reveal delay={0.15}>
          <p className="max-w-[46ch] text-base leading-relaxed text-muted sm:text-lg">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
