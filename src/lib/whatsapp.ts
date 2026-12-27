import { contactConfig } from "@/config/contact";
import { siteConfig } from "@/config/site";
import { categoryName } from "@/types/vehicle";
import type { Enquiry } from "@/types/enquiry";

/** Returns null while no WhatsApp number is configured. */
export function whatsappUrl(message = `Hello ${siteConfig.name}, I would like to enquire about a car rental.`) {
  return contactConfig.whatsapp
    ? `https://wa.me/${contactConfig.whatsapp}?text=${encodeURIComponent(message)}`
    : null;
}

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date));

export function buildEnquiryMessage(enquiry: Enquiry) {
  return [
    `*New travel enquiry: ${siteConfig.name}*`,
    "",
    `*Name:* ${enquiry.name}`,
    `*Mobile:* +91 ${enquiry.mobile}`,
    `*Pickup:* ${enquiry.pickup}`,
    `*Destination:* ${enquiry.destination}`,
    `*Travel date:* ${formatDate(enquiry.travelDate)}`,
    ...(enquiry.returnDate ? [`*Return date:* ${formatDate(enquiry.returnDate)}`] : []),
    `*Vehicle:* ${categoryName(enquiry.vehicle)}`,
    `*Passengers:* ${enquiry.passengers}`,
    ...(enquiry.requirements ? [`*Requirements:* ${enquiry.requirements}`] : []),
    "",
    "Please confirm availability and pricing.",
  ].join("\n");
}
