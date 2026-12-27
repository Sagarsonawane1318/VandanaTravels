import { Check } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { TravelEnquiryForm } from "@/components/forms/TravelEnquiryForm";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const notes = [
  "Your details become a ready-to-send message.",
  "Our team replies about availability and pricing.",
  "Nothing is booked until you both agree.",
];

export function EnquirySection() {
  return (
    <section id="enquiry" className="relative border-y border-line bg-band py-24 lg:py-36">
      <Container className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            title="Where Would You Like to Go?"
            description="Tell us about your trip. Submitting the form prepares an enquiry; it does not reserve a vehicle."
          />
          <Reveal delay={0.2}>
            <ul className="mt-8 space-y-4">
              {notes.map((note) => (
                <li key={note} className="flex gap-3 text-slate">
                  <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" />
                  {note}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal>
          <GlassCard className="rounded-[2rem] p-5 shadow-[0_40px_100px_-50px_rgb(16_58_130/0.45)] sm:p-9">
            <TravelEnquiryForm />
          </GlassCard>
        </Reveal>
      </Container>
    </section>
  );
}
