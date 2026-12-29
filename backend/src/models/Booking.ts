import mongoose, { Document, Schema } from 'mongoose';

export type BookingStatus =
  | 'pending'
  | 'accepted'
  | 'confirmed'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'rejected';

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';

export interface IBooking extends Document {
  customer: mongoose.Types.ObjectId;
  provider: mongoose.Types.ObjectId;
  service: mongoose.Types.ObjectId;
  bookingDate: string; // YYYY-MM-DD
  timeSlot: string; // e.g., "10:00 AM"
  addressSnapshot: {
    label: string;
    line1: string;
    landmark?: string;
    city: string;
    state: string;
    pincode: string;
  };
  priceSnapshot: number; // INR
  amountPaise: number; // integer paise
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  notes?: string;
  cancellationReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema = new Schema<IBooking>(
  {
    customer: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    provider: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    service: { type: Schema.Types.ObjectId, ref: 'Service', required: true, index: true },
    bookingDate: { type: String, required: true, index: true },
    timeSlot: { type: String, required: true },
    addressSnapshot: {
      label: { type: String, required: true },
      line1: { type: String, required: true },
      landmark: { type: String },
      city: { type: String, required: true },
      state: { type: String, required: true },
      pincode: { type: String, required: true },
    },
    priceSnapshot: { type: Number, required: true, min: 0 },
    amountPaise: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'confirmed', 'in_progress', 'completed', 'cancelled', 'rejected'],
      default: 'pending',
      index: true,
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded'],
      default: 'pending',
      index: true,
    },
    notes: { type: String, maxlength: 500 },
    cancellationReason: { type: String, maxlength: 500 },
  },
  { timestamps: true }
);

BookingSchema.index({ provider: 1, bookingDate: 1, timeSlot: 1 });

export const Booking = mongoose.model<IBooking>('Booking', BookingSchema);
