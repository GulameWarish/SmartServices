import { z } from 'zod';
import { SERVICE_CATEGORIES } from '../models/Service';

export const createServiceSchema = z.object({
  title: z.string().trim().min(4, 'Title must be at least 4 characters').max(120),
  description: z.string().trim().min(15, 'Description must be at least 15 characters').max(2000),
  category: z.enum(SERVICE_CATEGORIES),
  images: z.array(z.string().url()).min(1, 'At least one service image URL is required').optional(),
  price: z.number().min(99, 'Minimum service price is ₹99').max(500000),
  durationMinutes: z.number().int().min(15).max(720),
  city: z.string().trim().min(2).max(60),
  whatsIncluded: z.array(z.string().trim()).optional(),
  whatsExcluded: z.array(z.string().trim()).optional(),
  cancellationPolicy: z.string().trim().max(500).optional(),
});

export const updateServiceSchema = createServiceSchema.partial().extend({
  isActive: z.boolean().optional(),
});
