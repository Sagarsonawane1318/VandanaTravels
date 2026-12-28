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
        <a href="https://sketchfab.com/3d-models/2021-hyundai-aura-with-textures-8704d4b199ed4f878b87f4af34c38f79" rel="noopener noreferrer" target="_blank">
          2021 Hyundai Aura (With Textures)
        </a>{" "}
        by <a href="https://sketchfab.com/shreyanshchaurasia13" rel="noopener noreferrer" target="_blank">ShreyanshChaurasia_13</a>, used under{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener noreferrer" target="_blank">CC BY 4.0</a>. Materials were changed and
        geometry simplified. Hyundai and Aura are trademarks of their owner, which is not affiliated with this website. Photographs are from Pexels.
      </p>
    </LegalPage>
  );
}
