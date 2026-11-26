import { z } from "zod";
import { inquiryValues } from "@/data/inquiry";

const clean = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    // strip control characters (keeps newlines/tabs)
    .transform((s) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, ""));

export const contactSchema = z.object({
  name: clean(100).pipe(z.string().min(2, "Please enter your full name.")),
  email: z.string().trim().max(200).email("Please enter a valid email address."),
  phone: clean(40)
    .optional()
    .or(z.literal(""))
    .refine((v) => !v || /^[+()\d\s.-]{6,40}$/.test(v), "Please enter a valid phone number."),
  organization: clean(120).optional().or(z.literal("")),
  inquiry: z.enum(inquiryValues, { errorMap: () => ({ message: "Please choose an inquiry type." }) }),
  subject: clean(150).pipe(z.string().min(3, "Please add a short subject.")),
  message: clean(5000).pipe(z.string().min(10, "Please write a message of at least 10 characters.")),
  // Spam protection
  website: z.string().max(0).optional().or(z.literal("")), // honeypot — must stay empty
  startedAt: z.number().int().positive(),
});

export type ContactInput = z.infer<typeof contactSchema>;
