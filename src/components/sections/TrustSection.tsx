import { Armchair, CarFront, MessageSquareText, Signpost } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";

const points = [
  { icon: CarFront, title: "Multiple Vehicle Options", text: "Hatchbacks to tempo travellers" },
  { icon: Armchair, title: "Comfortable Travel", text: "Pick the space your trip needs" },
  { icon: Signpost, title: "Local & Outstation Trips", text: "Around Nashik and beyond" },
  { icon: MessageSquareText, title: "Easy Booking Enquiries", text: "One short form to get started" },
];

export function TrustSection() {
  return (
    <section aria-label="At a glance" className="relative border-y border-line bg-band">
      <div aria-hidden className="absolute inset-x-0 -top-px mx-auto h-px max-w-3xl bg-linear-to-r from-transparent via-electric/60 to-transparent" />
      <Container>
        <ul className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-line">
          {points.map(({ icon: Icon, title, text }, index) => (
            <li key={title} className="py-7 pr-4 lg:px-7 lg:py-10 lg:first:pl-0">
              <Reveal delay={index * 0.08} className="flex flex-col gap-3 lg:flex-row lg:gap-4">
                <Icon aria-hidden strokeWidth={1.5} className="size-7 shrink-0 text-accent" />
                <div>
                  <p className="font-display leading-snug font-medium">{title}</p>
                  <p className="mt-1 text-sm text-muted">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
