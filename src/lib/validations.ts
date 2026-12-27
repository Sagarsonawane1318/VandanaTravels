import { z } from "zod";
import { vehicleCategories, type VehicleCategory } from "@/types/vehicle";

const categoryIds = vehicleCategories.map((category) => category.id) as [VehicleCategory, ...VehicleCategory[]];

/** Today in India as YYYY-MM-DD, which compares correctly as a string. */
export const todayInIndia = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

export const enquirySchema = z
  .object({
    name: z.string().trim().min(2, "Enter your full name").max(80, "Keep the name under 80 characters"),
    mobile: z
      .string()
      .transform((value) => value.replace(/[\s()-]/g, "").replace(/^(?:\+91|0091|91(?=\d{10}$)|0)/, ""))
      .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number")),
    pickup: z.string().trim().min(2, "Enter a pickup location").max(120, "Keep this under 120 characters"),
    destination: z.string().trim().min(2, "Enter a destination").max(120, "Keep this under 120 characters"),
    travelDate: z.iso.date("Choose a travel date").refine((date) => date >= todayInIndia(), "Choose today or a later date"),
    returnDate: z.union([z.literal(""), z.iso.date("Choose a valid return date")]),
    vehicle: z.enum(categoryIds, "Choose a vehicle category"),
    passengers: z
      .string()
      .regex(/^\d+$/, "Enter the number of passengers")
      .transform(Number)
      .pipe(z.number().min(1, "At least 1 passenger").max(100, "For more than 100 people, add details below")),
    requirements: z.string().trim().max(600, "Keep this under 600 characters"),
  })
  .refine((data) => !data.returnDate || data.returnDate >= data.travelDate, {
    path: ["returnDate"],
    message: "Return date cannot be before the travel date",
  });
