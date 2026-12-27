import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Container className="max-w-3xl pt-36 pb-24 lg:pt-44">
      <h1 className="text-[clamp(2.25rem,1.5rem+3vw,3.75rem)] leading-tight">{title}</h1>
      <div className="mt-10 space-y-5 leading-relaxed text-slate [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4 [&_h2]:pt-6 [&_h2]:text-2xl [&_h2]:text-ink">
        {children}
      </div>
    </Container>
  );
}
