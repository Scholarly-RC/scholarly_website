import { z } from "zod";

export const contactSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.email("Please enter a valid email address."),
  subject: z.string().min(3, "Please provide a short subject."),
  message: z.string().min(10, "Please add a bit more detail to your message."),
});

export type ContactInput = z.infer<typeof contactSchema>;
