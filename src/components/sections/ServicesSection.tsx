import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { RouteLine } from "@/components/animations/RouteLine";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";
import type { Service } from "@/types/common";

/** Position in the asymmetric grid, by order in the data file. */
const spans = [
  "sm:col-span-2 lg:col-span-7 lg:row-span-2 min-h-[380px] lg:min-h-[560px]",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
];

function ServiceCard({ service, featured }: { service: Service; featured: boolean }) {
  const { icon: Icon, image, title, description } = service;
  return (
    <a
      href="#enquiry"
      className={cn(
        "group relative flex h-full min-h-[270px] flex-col justify-between overflow-hidden rounded-[2rem] border border-line p-6 transition-[border-color,box-shadow] duration-500 hover:border-electric/50 hover:shadow-[0_30px_60px_-34px_rgb(16_58_130/0.6)] sm:p-7",
        image ? "bg-night text-white" : "bg-card",
      )}
    >
      {image ? (
        <>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={featured ? "(min-width: 1024px) 730px, 100vw" : "(min-width: 1024px) 520px, (min-width: 640px) 50vw, 100vw"}
            style={{ objectPosition: image.position }}
            className="object-cover transition-[scale] duration-900 ease-out-soft group-hover:scale-105"
          />
          <div aria-hidden className="absolute inset-0 bg-linear-to-t from-night/90 via-night/30 to-transparent" />
        </>
      ) : (
        <RouteLine
          viewBox="0 0 400 270"
          d="M-10 150 C 70 150 80 70 160 70 S 250 130 310 100 S 380 40 420 50"
          stops={[[160, 70], [310, 100]]}
          className="absolute inset-0 size-full"
        />
      )}

      <div className="relative flex items-start justify-between">
        <span className="grid size-12 place-items-center rounded-2xl border border-line bg-card/90 text-accent backdrop-blur-md">
          <Icon aria-hidden strokeWidth={1.6} className="size-6" />
        </span>
        <ArrowUpRight aria-hidden className="size-6 transition-[translate] duration-500 ease-out-soft group-hover:translate-x-1 group-hover:-translate-y-1" />
      </div>
      <div className="relative">
        <h3 className={cn(featured ? "text-3xl sm:text-4xl" : "text-2xl")}>{title}</h3>
        <p className={cn("mt-2 max-w-[38ch] leading-relaxed", image ? "text-white/90" : "text-slate")}>{description}</p>
      </div>
    </a>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="relative border-t border-line bg-band py-24 lg:py-36">
      <Container>
        <SectionHeading title="Travel Made Simple, Wherever Life Takes You." />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          {services.map((service, index) => (
            <li key={service.id} className={spans[index]}>
              <Reveal delay={(index % 3) * 0.08} className="h-full">
                <ServiceCard service={service} featured={index === 0} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
