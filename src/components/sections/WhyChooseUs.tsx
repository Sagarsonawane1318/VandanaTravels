import { CalendarCheck, CarFront, HeartHandshake, MapPin, SlidersHorizontal, Sparkles } from "lucide-react";
import Image from "next/image";
import { Parallax } from "@/components/animations/Parallax";
import { Reveal } from "@/components/animations/Reveal";
import { RouteLine } from "@/components/animations/RouteLine";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const reasons = [
  { icon: CarFront, title: "Multiple vehicle options", text: "Six categories, from compact hatchbacks to tempo travellers." },
  { icon: CalendarCheck, title: "Convenient booking enquiries", text: "Share your trip once and continue the conversation on WhatsApp." },
  { icon: Sparkles, title: "Solutions for different occasions", text: "Workdays, weddings, airport runs and holidays all start here." },
  { icon: SlidersHorizontal, title: "Flexible travel requirements", text: "Tell us about extra stops, luggage or timing and we will discuss it." },
  { icon: HeartHandshake, title: "Customer-focused service", text: "The conversation starts with your plans, then finds the vehicle." },
];

export function WhyChooseUs() {
  return (
    <section id="about" className="relative overflow-hidden py-24 lg:py-36">
      <div aria-hidden className="grid-lines absolute inset-0" />
      <Container className="relative grid gap-14 lg:grid-cols-[5fr_6fr] lg:gap-20">
        <div className="relative lg:sticky lg:top-28 lg:h-[calc(100svh-9rem)] lg:max-h-[760px]">
          <Reveal variant="mask" className="relative h-[460px] overflow-hidden rounded-[2rem] lg:h-full">
            <Parallax>
              <Image
                src="/images/gallery/ghat-road.jpg"
                alt="Highway with traffic winding through the hills of the Western Ghats"
                fill
                sizes="(min-width: 1024px) 540px, 100vw"
                className="object-cover saturate-[0.85]"
              />
            </Parallax>
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-night/45 via-transparent to-night/10" />
            <RouteLine
              viewBox="0 0 400 560"
              d="M60 -10 C 60 90 320 80 320 180 S 90 260 90 350 S 250 420 240 580"
              stops={[[320, 180], [90, 350]]}
              className="absolute inset-0 size-full"
            />
          </Reveal>
          <Reveal delay={0.3} className="absolute inset-x-4 bottom-4 lg:inset-x-6 lg:bottom-6">
            <GlassCard className="bg-card flex items-center gap-4 p-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-electric/20 text-accent">
                <MapPin aria-hidden className="size-6" />
              </span>
              <div>
                <p className="font-display text-lg font-medium">Local Nashik presence</p>
                <p className="text-sm text-slate">Our office is at Bali Mandir, Nashik.</p>
              </div>
            </GlassCard>
          </Reveal>
        </div>

        <div className="lg:py-8">
          <SectionHeading
            title="More Than Just a Ride. A Better Travel Experience."
            description="Vandana Travels is a car rental and travel service based in Nashik, for people heading across town or across the state."
          />
          <ul className="mt-12 border-t border-line">
            {reasons.map(({ icon: Icon, title, text }) => (
              <li key={title} className="border-b border-line">
                <Reveal className="group flex gap-5 py-7">
                  <Icon aria-hidden strokeWidth={1.5} className="mt-0.5 size-7 shrink-0 text-accent transition-colors duration-300 group-hover:text-accent" />
                  <div>
                    <h3 className="text-xl sm:text-2xl">{title}</h3>
                    <p className="mt-1.5 max-w-[48ch] leading-relaxed text-muted">{text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
