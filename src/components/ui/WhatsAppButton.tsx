import type { ReactNode } from "react";
import { whatsappUrl } from "@/lib/whatsapp";
import { ButtonLink } from "./Button";
import { WhatsAppIcon } from "./WhatsAppIcon";

/** Where a WhatsApp action leads: the chat, or the enquiry form until a number is configured. */
export function whatsappLinkProps() {
  const url = whatsappUrl();
  return url ? { href: url, target: "_blank", rel: "noopener noreferrer" } : { href: "/#enquiry" };
}

export function WhatsAppButton({ children, fill }: { children: ReactNode; fill?: "always" | "phone" }) {
  return (
    <ButtonLink variant="secondary" fill={fill} {...whatsappLinkProps()}>
      <WhatsAppIcon className="size-5 text-accent" />
      {children}
    </ButtonLink>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      {...whatsappLinkProps()}
      aria-label="Chat on WhatsApp"
      className="fixed border border-line bg-card right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full text-accent shadow-[0_10px_40px_-10px_rgb(10_86_208/0.5)] transition-transform duration-300 ease-out-soft hover:scale-108 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
