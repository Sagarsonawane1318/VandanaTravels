export const vehicleCategories = [
  { id: "hatchback", label: "Hatchbacks", singular: "Hatchback" },
  { id: "sedan", label: "Sedans", singular: "Sedan" },
  { id: "suv", label: "SUVs", singular: "SUV" },
  { id: "luxury", label: "Luxury Cars", singular: "Luxury Car" },
  { id: "muv", label: "MUVs", singular: "MUV" },
  { id: "tempo", label: "Tempo Travellers", singular: "Tempo Traveller" },
] as const;

export type VehicleCategory = (typeof vehicleCategories)[number]["id"];

export const categoryName = (id: VehicleCategory) =>
  vehicleCategories.find((category) => category.id === id)?.singular ?? id;

export interface Vehicle {
  id: string;
  name: string;
  category: VehicleCategory;
  description: string;
  idealFor: string[];
  image: { src: string; alt: string; position?: string };
  /** Fill in only once verified for the actual vehicle. Empty fields are not shown. */
  seats?: string;
  luggage?: string;
  transmission?: string;
  fuel?: string;
}
