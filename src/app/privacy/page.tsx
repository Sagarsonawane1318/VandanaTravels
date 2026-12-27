import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { formattedAddress } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Vandana Travels handles the details you share through this website.",
  alternates: { canonical: "/privacy" },
};

/** Describes how the site works today. The business should review it before launch. */
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>This page explains what happens to the details you enter on this website.</p>
      <h2>Enquiry form</h2>
      <p>
        The form asks for your name, mobile number and trip details. Your browser uses them to prepare a WhatsApp message. This website does not
        store them. We receive them only when you send the message, and we use them to respond to your enquiry.
      </p>
      <h2>Other services</h2>
      <p>
        Messages sent through WhatsApp are also covered by WhatsApp&apos;s own privacy policy. The map on our home page is provided by Google Maps,
        which may collect technical information such as your IP address and may use cookies.
      </p>
      <h2>Cookies and analytics</h2>
      <p>This website does not set its own cookies and does not run analytics or advertising trackers.</p>
      <h2>Your choices</h2>
      <p>You can ask us to correct or delete the enquiry details you have sent us by contacting us on WhatsApp or at our office: {formattedAddress}.</p>
    </LegalPage>
  );
}
