import { BriefcaseBusiness, Building2, Mountain, PlaneTakeoff, Route, UsersRound } from "lucide-react";
import type { Service } from "@/types/common";

export const services: Service[] = [
  {
    id: "outstation",
    title: "Outstation Trips",
    footerLabel: "Outstation Travel",
    description: "Comfortable travel solutions for journeys beyond the city.",
    icon: Mountain,
    image: { src: "/images/services/outstation.jpg", alt: "Road winding through green hills in India" },
  },
  {
    id: "local",
    title: "Local City Travel",
    footerLabel: "Local Travel",
    description: "Convenient transportation for travelling around Nashik.",
    icon: Building2,
    image: { src: "/images/services/local.jpg", alt: "Dark car in evening city traffic", position: "50% 30%" },
  },
  {
    id: "airport",
    title: "Airport Transfers",
    footerLabel: "Airport Transfers",
    description: "Convenient airport pickup and drop-off enquiries.",
    icon: PlaneTakeoff,
    image: { src: "/images/services/airport.jpg", alt: "Aircraft at a gate on a wet apron at night" },
  },
  {
    id: "group",
    title: "Family & Group Travel",
    footerLabel: "Group Travel",
    description: "Vehicle options for family outings and group journeys.",
    icon: UsersRound,
    image: { src: "/images/services/family.jpg", alt: "Traveller loading bags into an SUV before a trip", position: "50% 72%" },
  },
  {
    id: "corporate",
    title: "Corporate Travel",
    description: "Travel arrangements for professional and business requirements.",
    icon: BriefcaseBusiness,
    image: { src: "/images/services/corporate.jpg", alt: "Business traveller working on a laptop in the back seat" },
  },
  {
    id: "custom",
    title: "Custom Travel Plans",
    description: "Flexible travel enquiries based on individual requirements.",
    icon: Route,
  },
];
