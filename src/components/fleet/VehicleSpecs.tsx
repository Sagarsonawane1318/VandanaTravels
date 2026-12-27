import { Fuel, Luggage, Settings2, UsersRound } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Vehicle } from "@/types/vehicle";

/** Shows only the specifications that have been filled in as verified. Renders nothing otherwise. */
export function VehicleSpecs({ vehicle, className }: { vehicle: Vehicle; className?: string }) {
  const specs = [
    { icon: UsersRound, label: "Seats", value: vehicle.seats },
    { icon: Luggage, label: "Luggage", value: vehicle.luggage },
    { icon: Settings2, label: "Transmission", value: vehicle.transmission },
    { icon: Fuel, label: "Fuel", value: vehicle.fuel },
  ].filter((spec) => spec.value);

  if (specs.length === 0) return null;

  return (
    <dl className={cn("grid grid-cols-2 gap-3 text-sm", className)}>
      {specs.map(({ icon: Icon, label, value }) => (
        <div key={label} className="flex items-center gap-2.5">
          <Icon aria-hidden className="size-4 text-accent" />
          <dt className="sr-only">{label}</dt>
          <dd className="text-slate">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
