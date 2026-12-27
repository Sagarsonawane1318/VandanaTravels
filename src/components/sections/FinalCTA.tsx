import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { RouteLine } from "@/components/animations/RouteLine";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function FinalCTA() {
  return (
    <section aria-label="Start your journey" className="relative flex min-h-[800px] overflow-hidden lg:min-h-[92svh] lg:items-center">
      <div className="absolute inset-x-0 bottom-0 h-[58%] max-lg:mask-t-from-70% lg:h-full">
        <Image
          src="/images/hero/studio-light-rear.jpg"
          alt="Deep blue concept car seen from behind, tail lights lit"
          fill
          quality={85}
          sizes="(max-width: 1023px) 110vh, (max-aspect-ratio: 16/9) 180vh, 100vw"
          className="object-cover object-[85%_100%] lg:object-[78%_100%]"
        />
      </div>
      <div aria-hidden className="absolute inset-0 bg-linear-to-b from-page via-transparent via-80% to-band" />
      <RouteLine
        viewBox="0 0 1440 300"
        d="M-20 230 C 220 230 260 90 480 90 S 820 200 1000 140 S 1300 20 1480 60"
        stops={[[480, 90], [1000, 140]]}
        className="absolute inset-x-0 top-10 hidden w-full opacity-60 lg:block"
      />
      <Container className="relative pt-24 pb-20">
        <SectionHeading
          title="Your Next Journey Starts Here."
          description="Whether it's a quick city ride or a memorable road trip, let Vandana Travels help you get moving."
        />
        <Reveal delay={0.25} className="mt-9 flex flex-col gap-3 min-[480px]:flex-row">
          <ButtonLink href="#enquiry" arrow fill="phone">Book Your Ride</ButtonLink>
          <WhatsAppButton fill="phone">Chat on WhatsApp</WhatsAppButton>
        </Reveal>
      </Container>
    </section>
  );
}
