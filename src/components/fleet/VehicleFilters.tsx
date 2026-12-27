"use client";

import * as m from "motion/react-m";
import { cn } from "@/lib/utils";
import { vehicleCategories, type VehicleCategory } from "@/types/vehicle";

export type Filter = VehicleCategory | "all";

const filters: { id: Filter; label: string }[] = [{ id: "all", label: "All" }, ...vehicleCategories];

export function VehicleFilters({ value, onChange }: { value: Filter; onChange: (filter: Filter) => void }) {
  return (
    <div className="no-scrollbar -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
      <div role="group" aria-label="Filter vehicles by category" className="flex w-max gap-1 rounded-full border border-line bg-card p-1.5">
        {filters.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={value === id}
            onClick={() => onChange(id)}
            className={cn(
              "relative min-h-11 rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors duration-300 sm:px-5",
              value === id ? "text-white" : "text-slate hover:text-ink",
            )}
          >
            {value === id && (
              <m.span
                layoutId="fleet-filter"
                className="absolute inset-0 rounded-full bg-linear-to-r from-accent to-[#1169ea]"
                transition={{ type: "spring", stiffness: 360, damping: 34 }}
              />
            )}
            <span className="relative">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
