"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { selectVehicle } from "@/lib/enquiry";
import { categoryName, type Vehicle } from "@/types/vehicle";
import { VehicleSpecs } from "./VehicleSpecs";

export function VehicleCard({ vehicle, onDetails }: { vehicle: Vehicle; onDetails: () => void }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-line bg-card transition-[border-color,box-shadow,transform] duration-500 ease-out-soft hover:-translate-y-1.5 hover:border-electric/45 hover:shadow-[0_30px_70px_-35px_rgb(16_58_130/0.55)]">
      <div className="relative aspect-4/3 overflow-hidden">
        <Image
          src={vehicle.image.src}
          alt={vehicle.image.alt}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 84vw"
          style={{ objectPosition: vehicle.image.position }}
          className="object-cover transition-[scale] duration-700 ease-out-soft group-hover:scale-106"
        />
        <Badge className="absolute top-4 left-4 bg-card/85 backdrop-blur-md">{categoryName(vehicle.category)}</Badge>
      </div>

      <div className="flex flex-1 flex-col px-6 pt-6 pb-5">
        <h3 className="text-2xl">{vehicle.name}</h3>
        <p className="mt-2.5 mb-5 leading-relaxed text-muted">{vehicle.description}</p>
        <VehicleSpecs vehicle={vehicle} className="mb-5" />
        <div className="mt-auto flex items-center justify-between border-t border-line pt-4">
          <a
            href="#enquiry"
            onClick={() => selectVehicle(vehicle.category)}
            aria-label={`Enquire now about ${vehicle.name}`}
            className="group/cta inline-flex min-h-11 items-center gap-2.5 font-semibold text-accent"
          >
            Enquire Now
            <ArrowRight aria-hidden className="size-4 transition-transform duration-300 ease-out-soft group-hover:translate-x-1.5" />
          </a>
          <button
            type="button"
            onClick={onDetails}
            aria-label={`View details of ${vehicle.name}`}
            className="min-h-11 px-2 text-sm text-slate underline-offset-4 transition-colors hover:text-ink hover:underline"
          >
            Details
          </button>
        </div>
      </div>
    </article>
  );
}
