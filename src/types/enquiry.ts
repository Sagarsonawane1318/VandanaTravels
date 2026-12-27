import type { z } from "zod";
import type { enquirySchema } from "@/lib/validations";

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;
