import { z } from 'zod';

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .min(1, 'Full name is required')
    .min(2, 'Full name must be at least 2 characters'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  companyName: z
    .string()
    .min(1, 'Company name is required')
    .min(2, 'Company name must be at least 2 characters'),
  companySize: z
    .string()
    .min(1, 'Please select your company size'),
  supplierCount: z
    .string()
    .min(1, 'Please select your supplier count'),
  message: z
    .string()
    .optional(),
});

export type ContactFormSchema = z.infer<typeof contactFormSchema>;
