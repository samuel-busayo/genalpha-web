import { z } from "zod";

export const leadSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must not exceed 100 characters"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .regex(/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/, {
      message: "Please enter a valid phone number",
    })
    .optional()
    .or(z.literal("")),
  source: z
    .enum(["website", "download", "contact_form", "referral", "other"])
    .default("website"),
});

export type LeadInput = z.infer<typeof leadSchema>;
