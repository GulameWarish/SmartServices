import mongoose, { Document, Schema } from 'mongoose';

export const SERVICE_CATEGORIES = [
  'AC Repair & Service',
  'Electrician',
  'Plumbing',
  'Home Cleaning',
  'Deep Cleaning',
  'Painting',
  'Carpentry',
  'Appliance Repair',
  'Pest Control',
  'CCTV Installation',
  'HVAC Maintenance',
  'Commercial Maintenance',
  'Water Purifier Service',
  'Washing Machine Repair',
  'Refrigerator Repair',
] as const;

export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number];

export interface IService extends Document {
  title: string;
  description: string;
  category: ServiceCategory;
  images: string[];
  price: number; // INR
  durationMinutes: number;
  provider: mongoose.Types.ObjectId;
  city: string;
  ratingAverage: number;
  ratingCount: number;
  whatsIncluded: string[];
  whatsExcluded: string[];
  cancellationPolicy: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ServiceSchema = new Schema<IService>(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, trim: true, maxlength: 2000 },
    category: { type: String, enum: SERVICE_CATEGORIES, required: true, index: true },
    images: { type: [String], default: [] },
    price: { type: Number, required: true, min: 99 },
    durationMinutes: { type: Number, required: true, min: 15, max: 720 },
    provider: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    city: { type: String, required: true, trim: true, default: 'Bengaluru', index: true },
    ratingAverage: { type: Number, default: 4.8, min: 0, max: 5 },
    ratingCount: { type: Number, default: 0, min: 0 },
    whatsIncluded: { type: [String], default: [] },
    whatsExcluded: { type: [String], default: [] },
    cancellationPolicy: {
      type: String,
      default: 'Free cancellation or rescheduling up to 4 hours before the scheduled slot.',
    },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

ServiceSchema.index({ title: 'text', description: 'text', category: 'text', city: 'text' });

export const Service = mongoose.model<IService>('Service', ServiceSchema);
