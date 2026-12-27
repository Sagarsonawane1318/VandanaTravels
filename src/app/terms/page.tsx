import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms for using the Vandana Travels website and sending travel enquiries.",
  alternates: { canonical: "/terms" },
};

/** Covers website use only. Rental terms (payment, cancellation, deposits) must come from the business. */
export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions">
      <h2>Enquiries are not bookings</h2>
      <p>
        Sending an enquiry does not reserve a vehicle. A booking exists only once Vandana Travels has confirmed the vehicle, dates, price and
        rental terms with you directly.
      </p>
      <h2>Vehicles and photographs</h2>
      <p>
        Vehicle names, categories and photographs on this website are representative. The model, colour, features and seating of the vehicle
        offered to you may differ, so please confirm them before you book.
      </p>
      <h2>Pricing and rental terms</h2>
      <p>
        Prices are given on enquiry. Payment, cancellation, deposit, fuel, toll and driver arrangements are agreed with you before a booking is
        confirmed.
      </p>
      <h2 id="credits">Credits</h2>
      <p>
        The 3D car is adapted from{" "}
        <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept" rel="noopener noreferrer" target="_blank">
          Car Concept
        </a>{" "}
        by Eric Chadwick, © 2024 Darmstadt Graphics Group GmbH, used under{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener noreferrer" target="_blank">CC BY 4.0</a>. Colours were changed, logos
        removed and geometry simplified. It is an illustration, not a vehicle we offer. Photographs are from Pexels.
      </p>
    </LegalPage>
  );
}
