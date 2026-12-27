"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { Vehicle } from "@/types/vehicle";
import { VehicleCard } from "./VehicleCard";
import { VehicleDetails } from "./VehicleDetails";
import { VehicleFilters, type Filter } from "./VehicleFilters";

const INITIAL_COUNT = 6;
const ease = [0.22, 1, 0.36, 1] as const;

export function VehicleGrid({ vehicles }: { vehicles: Vehicle[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<Vehicle | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const matching = filter === "all" ? vehicles : vehicles.filter((vehicle) => vehicle.category === filter);
  const canExpand = filter === "all" && vehicles.length > INITIAL_COUNT;
  const visible = canExpand && !showAll ? matching.slice(0, INITIAL_COUNT) : matching;

  return (
    <>
      <div className="mt-10 mb-8 lg:mt-14">
        <VehicleFilters value={filter} onChange={setFilter} />
        <p role="status" className="sr-only">{visible.length} vehicles shown</p>
      </div>

      {/* A swipeable row on phones, a grid from tablet up */}
      <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pt-2 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:p-0 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((vehicle, index) => (
            <m.li
              key={vehicle.id}
              layout
              data-reveal
              className="w-[84%] shrink-0 snap-start sm:w-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.7, ease, delay: (index % 3) * 0.08, layout: { duration: 0.5, ease } }}
            >
              <VehicleCard
                vehicle={vehicle}
                onDetails={() => {
                  setSelected(vehicle);
                  setDetailsOpen(true);
                }}
              />
            </m.li>
          ))}
        </AnimatePresence>
      </ul>

      <div className="mt-8 flex flex-col items-center gap-5 text-center lg:mt-12">
        {canExpand && (
          <Button variant="secondary" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
            {showAll ? "Show Fewer Vehicles" : "View All Vehicles"}
          </Button>
        )}
        <p className="max-w-[60ch] text-sm text-muted">Photos are representative. Models, specifications and availability are confirmed when you enquire.</p>
      </div>

      {selected && <VehicleDetails vehicle={selected} open={detailsOpen} onClose={() => setDetailsOpen(false)} />}
    </>
  );
}
