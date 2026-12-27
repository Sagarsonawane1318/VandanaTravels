import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { whatsappLinkProps } from "@/components/ui/WhatsAppButton";
import { contactConfig, formatPhone } from "@/config/contact";
import { formattedAddress, siteConfig } from "@/config/site";
import { navigation } from "@/data/navigation";
import { services } from "@/data/services";

const linkClass = "inline-block py-1.5 text-muted transition-colors hover:text-ink";

export function Footer() {
  return (
    <footer className="border-t border-line bg-band">
      <Container className="grid grid-cols-2 gap-x-6 gap-y-12 py-16 lg:grid-cols-[1.6fr_1fr_1fr_1.4fr] lg:py-20">
        <div className="max-lg:col-span-2">
          <Logo />
          <p className="mt-5 max-w-[34ch] leading-relaxed text-muted">{siteConfig.shortDescription}</p>
        </div>

        <nav aria-label="Quick links">
          <h2 className="mb-3 text-base">Quick Links</h2>
          <ul>
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <Link href={`/#${id}`} className={linkClass}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Travel services">
          <h2 className="mb-3 text-base">Travel Services</h2>
          <ul>
            {services.flatMap(({ id, footerLabel }) =>
              footerLabel ? (
                <li key={id}>
                  <Link href="/#services" className={linkClass}>{footerLabel}</Link>
                </li>
              ) : (
                []
              ),
            )}
          </ul>
        </nav>

        <div className="max-lg:col-span-2">
          <h2 className="mb-3 text-base">Contact</h2>
          <address className="space-y-1 text-muted not-italic">
            <p className="max-w-[26ch] py-1.5 leading-relaxed">{formattedAddress}</p>
            <p>
              Phone:{" "}
              {contactConfig.phone ? (
                <a href={`tel:+${contactConfig.phone}`} className={linkClass}>{formatPhone(contactConfig.phone)}</a>
              ) : (
                "coming soon"
              )}
            </p>
            <p>
              WhatsApp:{" "}
              {contactConfig.whatsapp ? (
                <a {...whatsappLinkProps()} className={linkClass}>{formatPhone(contactConfig.whatsapp)}</a>
              ) : (
                "coming soon"
              )}
            </p>
          </address>
        </div>
      </Container>

      <Container className="flex flex-wrap items-center gap-x-7 gap-y-2 border-t border-line py-6 pr-24 text-sm text-muted sm:pr-28">
        <p className="mr-auto">
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
        <Link href="/privacy" className={linkClass}>Privacy Policy</Link>
        <Link href="/terms" className={linkClass}>Terms &amp; Conditions</Link>
        <a href="#top" className="inline-flex items-center gap-2 py-1.5 transition-colors hover:text-ink">
          Back to top <ArrowUp aria-hidden className="size-4" />
        </a>
      </Container>
    </footer>
  );
}
