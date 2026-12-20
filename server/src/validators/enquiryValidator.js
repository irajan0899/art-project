import { z } from 'zod';

export const createEnquirySchema = {
  body: z.object({
    type: z.enum(['artwork', 'commission', 'gallery', 'general']).default('general'),
    artwork: z.string().optional().nullable(),
    name: z.string().trim().min(2, 'Please enter your name.').max(120),
    email: z.string().trim().email('Please enter a valid email address.'),
    phone: z.string().trim().max(40).optional().default(''),
    message: z.string().trim().min(10, 'Please include a short message (at least 10 characters).').max(3000),
    budget: z.string().trim().max(100).optional().default(''),
    dimensionsRequest: z.string().trim().max(120).optional().default(''),
    website: z.string().optional().default(''), // honeypot spam field
  }),
};
