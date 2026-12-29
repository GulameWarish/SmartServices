export type UserRole = 'customer' | 'provider' | 'admin';

export interface Address {
  _id?: string;
  label: string;
  line1: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export interface User {
  id: string;
  _id?: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  profileImage?: string;
  businessName?: string;
  bio?: string;
  serviceAreas?: string[];
  isVerifiedProvider?: boolean;
  isActive?: boolean;
  addresses?: Address[];
  favourites?: string[] | Service[];
}

export interface Service {
  _id: string;
  title: string;
  description: string;
  category: string;
  images: string[];
  price: number;
  durationMinutes: number;
  city: string;
  ratingAverage: number;
  ratingCount: number;
  whatsIncluded: string[];
  whatsExcluded: string[];
  cancellationPolicy: string;
  isActive: boolean;
  provider: {
    _id: string;
    name: string;
    businessName?: string;
    profileImage?: string;
    bio?: string;
    isVerifiedProvider?: boolean;
    serviceAreas?: string[];
  };
}

export interface Booking {
  _id: string;
  customer: User;
  provider: User;
  service: Service;
  bookingDate: string;
  timeSlot: string;
  addressSnapshot: Address;
  priceSnapshot: number;
  amountPaise: number;
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled' | 'rejected';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  notes?: string;
  createdAt: string;
}

export interface Review {
  _id: string;
  customer: { _id: string; name: string; profileImage?: string };
  service?: { _id: string; title: string; category: string };
  rating: number;
  comment: string;
  createdAt: string;
}

export interface NotificationItem {
  _id: string;
  title: string;
  message: string;
  type: 'booking' | 'payment' | 'system' | 'review';
  read: boolean;
  createdAt: string;
}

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
