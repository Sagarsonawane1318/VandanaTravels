import type { Enquiry } from "@/types/enquiry";
import type { VehicleCategory } from "@/types/vehicle";
import { buildEnquiryMessage, whatsappUrl } from "./whatsapp";

export interface EnquiryResult {
  message: string;
  /** Null when no WhatsApp number is configured. */
  url: string | null;
}

/**
 * The only place that decides where an enquiry goes. Today it opens WhatsApp with a prefilled message.
 * To use a backend, POST `enquiry` to /api/enquiry here and keep the same return shape.
 */
export async function submitEnquiry(enquiry: Enquiry): Promise<EnquiryResult> {
  const message = buildEnquiryMessage(enquiry);
  const url = whatsappUrl(message);
  if (url) window.open(url, "_blank", "noopener,noreferrer");
  return { message, url };
}

/* Lets a fleet card preselect its category in the form without coupling the two components. */
const SELECT_EVENT = "vandana:select-vehicle";

export const selectVehicle = (category: VehicleCategory) =>
  window.dispatchEvent(new CustomEvent<VehicleCategory>(SELECT_EVENT, { detail: category }));

export function onVehicleSelected(handler: (category: VehicleCategory) => void) {
  const listener = (event: Event) => handler((event as CustomEvent<VehicleCategory>).detail);
  window.addEventListener(SELECT_EVENT, listener);
  return () => window.removeEventListener(SELECT_EVENT, listener);
}
