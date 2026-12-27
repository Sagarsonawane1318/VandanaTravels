import type { Metadata } from "next";
import { BookingSteps } from "@/components/sections/BookingSteps";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { FleetSection } from "@/components/sections/FleetSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TravelExperience } from "@/components/sections/TravelExperience";
import { TrustSection } from "@/components/sections/TrustSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { localBusinessJsonLd } from "@/lib/seo";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c") }}
      />
      <HeroSection />
      <TrustSection />
      <FleetSection />
      <ServicesSection />
      <WhyChooseUs />
      <TravelExperience />
      <BookingSteps />
      <EnquirySection />
      <LocationSection />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
