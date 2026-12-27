import Image from "next/image";
import { Parallax } from "@/components/animations/Parallax";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function TravelExperience() {
  return (
    <section aria-labelledby="experience-title" className="relative flex min-h-[92svh] bg-night text-white items-end overflow-hidden">
      <Parallax>
        <Image
          src="/images/gallery/highway.jpg"
          alt="Cars on a highway curving through golden hills near Lonavala, Maharashtra"
          fill
          quality={85}
          sizes="(max-aspect-ratio: 3/2) 170vh, 100vw"
          className="object-cover"
        />
      </Parallax>
      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-night/80 via-night/20 to-transparent" />
      <div aria-hidden className="absolute inset-0 bg-linear-to-r from-night/65 via-night/10 to-transparent" />

      <Container className="relative pt-40 pb-16 lg:pb-24">
        <div id="experience-title">
          <TextReveal text="Make Every Mile Memorable." className="max-w-[11ch] text-[clamp(3rem,1.6rem+6.4vw,7.5rem)] leading-[0.95]" />
        </div>
        <Reveal delay={0.25} className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[46ch] text-lg leading-relaxed text-white/90">
            Weekend road trips, family visits, a long drive out through the ghats. Tell us where you are headed and we will help you find a
            vehicle to match.
          </p>
          <ButtonLink href="#enquiry" arrow>Plan Your Trip</ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
