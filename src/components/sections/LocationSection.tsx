import { MapPin, Navigation, Phone } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { contactConfig, formatPhone } from "@/config/contact";
import { siteConfig } from "@/config/site";

export function LocationSection() {
  const { landmark, city, region, country } = siteConfig.address;

  return (
    <section id="contact" className="py-24 lg:py-36">
      <Container>
        <SectionHeading title="Find Us in Nashik." />
        <Reveal className="relative mt-10 lg:mt-14">
          <div className="h-[380px] overflow-hidden rounded-[2rem] border border-line bg-card lg:h-[600px]">
            <iframe
              src={contactConfig.mapsEmbedUrl}
              title={`Map showing ${landmark}, ${city}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="map-tone size-full border-0"
            />
          </div>
          <GlassCard className="relative mx-3 -mt-20 rounded-[2rem] bg-card/90 p-7 lg:absolute lg:top-8 lg:right-8 lg:bottom-8 lg:m-0 lg:flex lg:w-[400px] lg:flex-col lg:p-9">
            <span className="grid size-14 place-items-center rounded-2xl bg-electric/20 text-accent">
              <MapPin aria-hidden className="size-7" />
            </span>
            <h3 className="mt-6 text-2xl">{siteConfig.name}</h3>
            <address className="mt-3 text-lg leading-relaxed text-slate not-italic">
              {landmark}, {city},
              <br />
              {region}, {country}
            </address>
            {contactConfig.phone && (
              <a href={`tel:+${contactConfig.phone}`} className="mt-4 inline-flex min-h-11 items-center gap-2.5 text-slate hover:text-ink">
                <Phone aria-hidden className="size-4 text-accent" />
                {formatPhone(contactConfig.phone)}
              </a>
            )}
            <div className="mt-8 flex flex-col gap-3 lg:mt-auto">
              <ButtonLink href={contactConfig.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" fill="always">
                <Navigation aria-hidden className="size-4" />
                Get Directions
              </ButtonLink>
              <WhatsAppButton fill="always">Contact Us</WhatsAppButton>
            </div>
          </GlassCard>
        </Reveal>
      </Container>
    </section>
  );
}
