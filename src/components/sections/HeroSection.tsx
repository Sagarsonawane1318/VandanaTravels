import { MapPin, PlaneTakeoff, Route } from "lucide-react";
import { SceneFallback } from "@/components/3d/SceneFallback";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroStage } from "./HeroStage";

const lines = [
  [{ text: "Every", order: 1 }, { text: "Journey", order: 2 }],
  [{ text: "Deserves", order: 3 }, { text: "a", order: 4 }],
];

/** The entrance is CSS only, so the headline never waits for JavaScript. Delays start as the intro clears. */
const rise = (order: number) => ({ style: { animationDelay: `${850 + order * 90}ms` } });

function FloatingNote({ icon: Icon, label, className, delay }: { icon: typeof Route; label: string; className: string; delay: number }) {
  return (
    <div {...rise(delay)} className={`absolute animate-rise hidden xl:block ${className}`}>
      <div className="glass flex animate-drift items-center gap-3 rounded-full py-2.5 pr-5 pl-3 text-sm text-slate" style={{ animationDelay: `${delay * -0.7}s` }}>
        <span className="grid size-8 place-items-center rounded-full bg-electric/20 text-accent">
          <Icon aria-hidden className="size-4" />
        </span>
        {label}
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <HeroStage
      still={<SceneFallback />}
      outro={
        <p className="font-display text-[clamp(1.9rem,1.2rem+3vw,4rem)] leading-[1.05] font-medium tracking-tight text-balance">
          From city streets to <span className="text-gradient">open roads.</span>
        </p>
      }
    >
      <Container className="flex flex-1 flex-col pt-28 pb-8 landscape:justify-center landscape:pt-24 landscape:pb-12 md:portrait:pt-40 md:portrait:pb-16">
        <p {...rise(0)} className="animate-rise text-[0.7rem] font-medium tracking-[0.14em] text-accent uppercase sm:text-xs">
          Your journey. Your comfort. Our priority.
        </p>

        <h1 className="mt-4 text-[clamp(2.6rem,1.4rem+4.4vw,5.25rem)] leading-[0.98] md:mt-6">
          {lines.map((line, index) => (
            <span key={index} className="block">
              {line.map(({ text, order }) => (
                <span key={text}>
                  <span {...rise(order)} className="inline-block animate-rise">{text}</span>{" "}
                </span>
              ))}
            </span>
          ))}
          <span {...rise(5)} className="block w-fit animate-rise text-gradient pb-[0.12em]">Better Ride.</span>
        </h1>

        <p {...rise(6)} className="mt-4 max-w-[40ch] animate-rise landscape:max-w-[32ch] xl:landscape:max-w-[40ch] text-[0.95rem] leading-relaxed text-slate md:mt-5 md:text-lg">
          Discover comfortable, reliable and convenient car rental solutions for every journey. From everyday travel to memorable road trips,
          Vandana Travels gets you there.
        </p>

        <div {...rise(7)} className="mt-auto flex animate-rise landscape:mt-8 flex-col gap-3 min-[480px]:flex-row">
          <ButtonLink href="#fleet" arrow fill="phone">Explore Our Fleet</ButtonLink>
          <ButtonLink href="#enquiry" variant="secondary" fill="phone">Book Your Ride</ButtonLink>
        </div>

        <p {...rise(8)} className="mt-5 flex animate-rise items-center gap-2 text-sm text-slate md:mt-8">
          <MapPin aria-hidden className="size-4 text-accent" />
          Your Travel Partner in Nashik
        </p>
      </Container>

      <FloatingNote icon={Route} label="Local and outstation trips" className="top-[24%] right-[8%]" delay={9} />
      <FloatingNote icon={PlaneTakeoff} label="Airport transfer enquiries" className="right-[34%] bottom-[11%]" delay={11} />
    </HeroStage>
  );
}
