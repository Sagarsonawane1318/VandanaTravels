import { z } from "zod";
import { enquirySchema } from "@/lib/validations";

/**
 * Integration point for a future backend. It validates, then reports that no delivery is configured,
 * so an enquiry can never look sent when it was not. Add email, CRM or database delivery (and rate
 * limiting) below, then call this route from submitEnquiry() in src/lib/enquiry.ts.
 */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const result = enquirySchema.safeParse(body);

  if (!result.success) {
    return Response.json({ error: "Invalid enquiry", fields: z.flattenError(result.error).fieldErrors }, { status: 400 });
  }

  return Response.json({ error: "Enquiry delivery is not configured. Please use WhatsApp." }, { status: 501 });
}
