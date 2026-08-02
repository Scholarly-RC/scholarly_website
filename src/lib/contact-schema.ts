import { z } from "zod";

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Please keep your name under 120 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Please enter a shorter email address."),
  subject: z
    .string()
    .trim()
    .min(3, "Please provide a short subject.")
    .max(160, "Please keep your subject under 160 characters.")
    .refine((value) => !/[\r\n]/.test(value), "Please use a single-line subject."),
  message: z
    .string()
    .trim()
    .min(10, "Please add a bit more detail to your message.")
    .max(5000, "Please keep your message under 5,000 characters."),
  website: z.string().trim().max(120).optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
