import type { Vehicle } from "@/types/vehicle";

/**
 * SAMPLE CONTENT. Replace names, photos and descriptions with the real fleet.
 * Add seats / luggage / transmission / fuel only after verifying them; they appear automatically.
 * The first six entries show by default, the rest after "View all vehicles".
 */
export const vehicles: Vehicle[] = [
  {
    id: "city-hatchback",
    name: "City Hatchback",
    category: "hatchback",
    description: "Compact and easy to park. A practical pick for errands and short hops around Nashik.",
    idealFor: ["City errands", "Solo travel", "Short trips"],
    image: { src: "/images/vehicles/hatchback-city.jpg", alt: "Blue hatchback seen from the rear, parked in an open lot", position: "50% 55%" },
  },
  {
    id: "comfort-sedan",
    name: "Comfort Sedan",
    category: "sedan",
    description: "A settled, quiet ride with a separate boot, suited to longer drives and airport runs.",
    idealFor: ["Airport runs", "Couples", "Day trips"],
    image: { src: "/images/vehicles/sedan-comfort.jpg", alt: "Black sedan facing the camera under a cloudy evening sky" },
  },
  {
    id: "touring-suv",
    name: "Touring SUV",
    category: "suv",
    description: "A higher seat and a confident stance for ghat roads, highways and weekend getaways.",
    idealFor: ["Ghat roads", "Weekend trips", "Families"],
    image: { src: "/images/vehicles/suv-touring.jpg", alt: "Dark SUV parked beside a hill road beneath storm clouds", position: "70% 60%" },
  },
  {
    id: "signature-luxury",
    name: "Signature Luxury",
    category: "luxury",
    description: "For the arrivals that matter: weddings, important guests and special evenings.",
    idealFor: ["Weddings", "Guests", "Special occasions"],
    image: { src: "/images/vehicles/luxury-signature.jpg", alt: "Black luxury saloon at night with its headlights glowing" },
  },
  {
    id: "family-muv",
    name: "Family MUV",
    category: "muv",
    description: "Room for the whole family to travel together, with bags along for the ride.",
    idealFor: ["Family outings", "Pilgrimages", "Longer stays"],
    image: { src: "/images/vehicles/muv-family.jpg", alt: "Dark multi-utility vehicle parked under a sunset sky", position: "50% 72%" },
  },
  {
    id: "group-tempo-traveller",
    name: "Group Tempo Traveller",
    category: "tempo",
    description: "One vehicle for the entire group, so nobody has to follow in a second car.",
    idealFor: ["Group tours", "Events", "Team travel"],
    image: { src: "/images/vehicles/tempo-group.jpg", alt: "White passenger van rounding a bend on a forest road" },
  },
  {
    id: "compact-hatchback",
    name: "Compact Hatchback",
    category: "hatchback",
    description: "A neat everyday car for getting across town without fuss.",
    idealFor: ["Daily use", "City meetings", "Short trips"],
    image: { src: "/images/vehicles/hatchback-compact.jpg", alt: "Black hatchback parked on an urban road, side view", position: "50% 64%" },
  },
  {
    id: "executive-sedan",
    name: "Executive Sedan",
    category: "sedan",
    description: "A composed choice for business days, client visits and city-to-city travel.",
    idealFor: ["Business travel", "Client visits", "Intercity"],
    image: { src: "/images/vehicles/sedan-executive.jpg", alt: "Black sedan driving through a city street with headlights on", position: "50% 72%" },
  },
  {
    id: "family-suv",
    name: "Family SUV",
    category: "suv",
    description: "Space, comfort and an easy view of the road for holidays with the family.",
    idealFor: ["Holidays", "Highways", "Families"],
    image: { src: "/images/vehicles/suv-family.jpg", alt: "Dark blue SUV on an open road under a wide sky", position: "100% 50%" },
  },
  {
    id: "grand-luxury",
    name: "Grand Luxury",
    category: "luxury",
    description: "A refined saloon for formal occasions, celebrations and evenings out.",
    idealFor: ["Formal events", "Executives", "Celebrations"],
    image: { src: "/images/vehicles/luxury-chauffeur.jpg", alt: "Black luxury saloon parked in a tree-lined courtyard" },
  },
  {
    id: "highway-muv",
    name: "Highway MUV",
    category: "muv",
    description: "Built around passengers, for long highway days with everyone on board.",
    idealFor: ["Outstation", "Large families", "Airport groups"],
    image: { src: "/images/vehicles/muv-highway.jpg", alt: "Black multi-utility vehicle driving on an open highway", position: "50% 68%" },
  },
];
