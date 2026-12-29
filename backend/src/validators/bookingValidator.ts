import { z } from 'zod';

export const createBookingSchema = z.object({
  serviceId: z.string().min(1, 'Service ID is required'),
  bookingDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Booking date must be YYYY-MM-DD'),
  timeSlot: z.string().min(3, 'Time slot is required'),
  addressSnapshot: z.object({
    label: z.string().trim().min(1),
    line1: z.string().trim().min(5),
    landmark: z.string().trim().optional(),
    city: z.string().trim().min(2),
    state: z.string().trim().min(2),
    pincode: z.string().trim().regex(/^\d{6}$/, 'Pincode must be 6 digits'),
  }),
  notes: z.string().trim().max(500).optional(),
});

export const verifyPaymentSchema = z.object({
  bookingId: z.string().min(1),
  razorpay_order_id: z.string().min(1),
  razorpay_payment_id: z.string().min(1),
  razorpay_signature: z.string().min(1),
});

export const createReviewSchema = z.object({
  bookingId: z.string().min(1),
  rating: z.number().int().min(1).max(5),
  comment: z.string().trim().min(5, 'Comment must be at least 5 characters').max(1000),
});
