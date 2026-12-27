"use client";

import * as m from "motion/react-m";
import { CalendarCheck, CarFront, MapPinned, PartyPopper } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  { icon: CarFront, title: "Choose Your Vehicle", text: "Explore vehicle options based on your travel requirements." },
  { icon: MapPinned, title: "Share Your Journey", text: "Provide your pickup location, destination and travel date." },
  { icon: CalendarCheck, title: "Confirm Availability", text: "Contact our team to enquire about vehicle availability and pricing." },
  { icon: PartyPopper, title: "Enjoy Your Journey", text: "Finalize your booking and get ready to travel." },
];

const draw = { duration: 1.6, ease: [0.45, 0, 0.2, 1] } as const;

export function BookingSteps() {
  return (
    <section aria-label="How booking works" className="relative overflow-hidden py-24 lg:py-36">
      <div aria-hidden className="absolute top-1/2 left-1/2 h-[480px] w-[900px] max-w-full -translate-1/2 rounded-full bg-electric/10 blur-[120px]" />
      <Container className="relative">
        <SectionHeading layout="center" title="Your Ride Is Just a Few Steps Away." />

        <div className="relative mt-14 lg:mt-20">
          {/* Connecting line: vertical on small screens, horizontal on desktop */}
          <div aria-hidden className="absolute top-6 bottom-6 left-6 w-px bg-line lg:hidden">
            <m.div
              className="size-full origin-top bg-linear-to-b from-electric to-cyan"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={draw}
            />
          </div>
          <div aria-hidden className="absolute top-6 right-[12.5%] left-[12.5%] hidden h-px bg-line lg:block">
            <m.div
              className="size-full origin-left bg-linear-to-r from-electric to-cyan"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={draw}
            />
          </div>

          <ol className="grid gap-6 lg:grid-cols-4 lg:gap-5">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <li key={title} className="relative pl-18 lg:pl-0">
                <span className="absolute top-0 left-0 z-10 grid size-12 place-items-center rounded-full border border-electric/45 bg-card font-display font-medium text-accent shadow-[0_8px_22px_-10px_rgb(10_86_208/0.6)] lg:relative lg:mx-auto lg:mb-8">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Reveal delay={index * 0.12} className="lg:h-[calc(100%-5rem)]">
                  <GlassCard className="h-full p-6 lg:p-7">
                    <Icon aria-hidden strokeWidth={1.5} className="size-8 text-accent" />
                    <h3 className="mt-5 text-xl lg:mt-8">{title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{text}</p>
                  </GlassCard>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
