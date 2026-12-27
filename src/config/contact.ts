/**
 * The single source of contact details. The environment can override them (see .env.example).
 * While a number is empty, call links are hidden and WhatsApp buttons lead to the enquiry form.
 */
const digits = (value: string | undefined) => (value ?? "").replace(/\D/g, "");

const mapsQuery = encodeURIComponent("Bali Mandir, Nashik, Maharashtra, India");

export const contactConfig = {
  phone: digits(process.env.NEXT_PUBLIC_PHONE_NUMBER),
  whatsapp: digits(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918605951318"),
  mapsEmbedUrl: process.env.NEXT_PUBLIC_MAPS_EMBED_URL || `https://www.google.com/maps?q=${mapsQuery}&output=embed`,
  mapsDirectionsUrl:
    process.env.NEXT_PUBLIC_MAPS_DIRECTIONS_URL || `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
} as const;

/** 919876543210 -> +91 98765 43210. Other formats are shown with a leading plus. */
export function formatPhone(value: string) {
  const match = /^91(\d{5})(\d{5})$/.exec(value);
  return match ? `+91 ${match[1]} ${match[2]}` : `+${value}`;
}
