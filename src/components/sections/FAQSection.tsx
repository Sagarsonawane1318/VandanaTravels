import { Reveal } from "@/components/animations/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/data/faqs";

export function FAQSection() {
  return (
    <section aria-label="Frequently asked questions" className="border-t border-line bg-band py-24 lg:py-36">
      <Container className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <SectionHeading
          title="Questions, Answered."
          description="If yours is not here, send it with your enquiry."
          className="lg:sticky lg:top-32 lg:self-start"
        />
        <Reveal>
          <Accordion items={faqs} />
        </Reveal>
      </Container>
    </section>
  );
}
