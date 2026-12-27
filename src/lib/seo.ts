import type { Metadata } from "next";
import { contactConfig } from "@/config/contact";
import { siteConfig } from "@/config/site";

export const baseMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: siteConfig.title, description: siteConfig.description },
  formatDetection: { telephone: false },
};

/** Verified facts only: no coordinates, opening hours, prices or ratings. */
export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRental",
  "@id": `${siteConfig.url}/#business`,
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  image: `${siteConfig.url}/opengraph-image.jpg`,
  areaServed: { "@type": "City", name: siteConfig.address.city },
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.landmark,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.region,
    addressCountry: siteConfig.address.countryCode,
  },
  ...(contactConfig.phone && { telephone: `+${contactConfig.phone}` }),
};
