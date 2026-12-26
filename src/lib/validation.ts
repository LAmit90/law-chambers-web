import { z } from "zod";
import { PRACTICE_AREAS } from "@/data/practiceAreas";

const allowedPracticeAreas = [
  "General Legal Enquiry",
  ...PRACTICE_AREAS.map((area) => area.title),
] as [string, ...string[]];

export const contactEnquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be 100 characters or fewer."),
  phone: z
    .string()
    .trim()
    .regex(
      /^[+]?[\d\s\-()]{10,18}$/,
      "Please enter a valid phone number (10 to 15 digits)."
    ),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  practiceArea: z.enum(allowedPracticeAreas, {
    errorMap: () => ({ message: "Please select a practice area." }),
  }),
  description: z
    .string()
    .trim()
    .min(15, "Please provide a brief description (at least 15 characters).")
    .max(1500, "Please keep your brief summary under 1,500 characters."),
  consent: z.literal(true, {
    errorMap: () => ({
      message:
        "Please acknowledge that submitting this form does not create an advocate–client relationship and no sensitive documents are included.",
    }),
  }),
  // Honeypot anti-spam field — must remain empty
  website: z.string().max(0).optional().default(""),
});

export type ContactEnquiryInput = z.infer<typeof contactEnquirySchema>;
