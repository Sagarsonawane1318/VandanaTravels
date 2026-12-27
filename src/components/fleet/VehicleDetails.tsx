"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { selectVehicle } from "@/lib/enquiry";
import { categoryName, type Vehicle } from "@/types/vehicle";
import { VehicleSpecs } from "./VehicleSpecs";

interface VehicleDetailsProps {
  vehicle: Vehicle;
  open: boolean;
  onClose: () => void;
}

export function VehicleDetails({ vehicle, open, onClose }: VehicleDetailsProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      label={vehicle.name}
      className="m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-[2rem] border border-line bg-card"
    >
      <div className="grid md:grid-cols-2">
        <div className="relative aspect-4/3 md:aspect-auto md:min-h-[460px]">
          <Image
            src={vehicle.image.src}
            alt={vehicle.image.alt}
            fill
            sizes="(min-width: 768px) 448px, 92vw"
            style={{ objectPosition: vehicle.image.position }}
            className="object-cover"
          />
        </div>
        <div className="flex flex-col p-7 sm:p-9">
          <Badge className="w-fit">{categoryName(vehicle.category)}</Badge>
          <h3 className="mt-4 text-3xl">{vehicle.name}</h3>
          <p className="mt-3 leading-relaxed text-muted">{vehicle.description}</p>
          <p className="mt-6 text-sm text-slate">Well suited to</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {vehicle.idealFor.map((use) => (
              <li key={use}><Badge>{use}</Badge></li>
            ))}
          </ul>
          <VehicleSpecs vehicle={vehicle} className="mt-6" />
          <p className="mt-6 mb-7 text-sm leading-relaxed text-muted">
            The photo is representative. Model, seating, luggage space and price are confirmed with you when you enquire.
          </p>
          <ButtonLink
            href="#enquiry"
            arrow
            fill="always"
            onClick={() => {
              selectVehicle(vehicle.category);
              onClose();
            }}
          >
            Enquire Now
          </ButtonLink>
        </div>
      </div>
      <button
        type="button"
        aria-label="Close details"
        onClick={onClose}
        className="absolute top-4 right-4 grid size-11 place-items-center rounded-full border border-line bg-page/70 backdrop-blur-md transition-colors hover:border-electric/45"
      >
        <X className="size-5" />
      </button>
    </Modal>
  );
}
