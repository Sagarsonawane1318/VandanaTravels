export const siteConfig = {
  name: "Vandana Travels",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  title: "Vandana Travels | Car Rental in Nashik",
  description:
    "Car rental and travel services in Nashik, Maharashtra. Enquire about local rides, outstation trips, airport transfers, corporate travel and group vehicles.",
  shortDescription: "Car rentals and travel services from Nashik, for city rides, long roads and everything between.",
  address: {
    landmark: "Bali Mandir",
    city: "Nashik",
    region: "Maharashtra",
    country: "India",
    countryCode: "IN",
  },
} as const;

export const formattedAddress = `${siteConfig.address.landmark}, ${siteConfig.address.city}, ${siteConfig.address.region}, ${siteConfig.address.country}`;
