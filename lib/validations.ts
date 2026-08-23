import { z } from 'zod';

export const inquirySchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  company: z.string().min(2, 'Company name is required'),
  country: z.string().min(2, 'Country is required'),
  email: z.string().email('Invalid business email'),
  phone: z.string().optional(),
  productId: z.string().optional(),
  productName: z.string().optional(),
  quantity: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  _website: z.string().optional(), // Honeypot field
});

export const productSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  shortDesc: z.string().min(5),
  description: z.string().min(10),
  categoryId: z.string().min(1),
  packaging: z.string().optional(),
  moq: z.string().optional(),
  incoterm: z.string().default('FOB Algiers'),
  shelfLife: z.string().optional(),
  container20: z.string().optional(),
  container40: z.string().optional(),
  origin: z.string().default('Algeria'),
  hsCode: z.string().optional(),
  certifications: z.array(z.string()).default([]),
  published: z.boolean().default(false),
});