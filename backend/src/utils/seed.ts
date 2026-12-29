import { connectDB } from '../config/db';
import { User } from '../models/User';
import { Service } from '../models/Service';
import { Booking } from '../models/Booking';
import { Payment } from '../models/Payment';
import { Review } from '../models/Review';
import mongoose from 'mongoose';

async function seed() {
  await connectDB();

  await Promise.all([
    User.deleteMany({}),
    Service.deleteMany({}),
    Booking.deleteMany({}),
    Payment.deleteMany({}),
    Review.deleteMany({}),
  ]);

  const admin = await User.create({
    name: 'Arjun Mehta',
    email: 'admin@smartservice.in',
    password: 'Password@123',
    role: 'admin',
    phone: '9876543210',
  });

  const customer = await User.create({
    name: 'Priya Sharma',
    email: 'customer@smartservice.in',
    password: 'Password@123',
    role: 'customer',
    phone: '9820112233',
    addresses: [
      {
        label: 'Home',
        line1: '402, Emerald Heights, Indiranagar 100ft Rd',
        landmark: 'Near Metro Station',
        city: 'Bengaluru',
        state: 'Karnataka',
        pincode: '560038',
        isDefault: true,
      },
    ],
  });

  const providers = await User.create([
    {
      name: 'Rajesh Verma',
      email: 'rajesh.ac@smartservice.in',
      password: 'Password@123',
      role: 'provider',
      phone: '9811223344',
      businessName: 'CoolAir Pro HVAC & AC Care',
      bio: '10+ years of experience in split/window AC servicing, gas refilling, and commercial HVAC duct cleaning.',
      serviceAreas: ['Bengaluru', 'Mumbai', 'Delhi NCR'],
      isVerifiedProvider: true,
    },
    {
      name: 'Suresh Nair',
      email: 'suresh.plumb@smartservice.in',
      password: 'Password@123',
      role: 'provider',
      phone: '9845001122',
      businessName: 'FlowFix Plumbing & Electrical',
      bio: 'Licensed residential plumber and certified electrician with transparent INR pricing.',
      serviceAreas: ['Bengaluru', 'Hyderabad', 'Pune'],
      isVerifiedProvider: true,
    },
    {
      name: 'Ananya Deshmukh',
      email: 'ananya.clean@smartservice.in',
      password: 'Password@123',
      role: 'provider',
      phone: '9765432109',
      businessName: 'SparkleHome Deep Cleaning',
      bio: 'Eco-friendly home deep cleaning, kitchen degreasing, and interior sanitization specialists.',
      serviceAreas: ['Mumbai', 'Pune', 'Bengaluru'],
      isVerifiedProvider: true,
    },
  ]);

  const servicesData = [
    {
      title: 'Split AC Jet Foam Service & Gas Check',
      description:
        'Complete indoor & outdoor unit deep jet cleaning, cooling coil sanitization, drain pipe flush, and refrigerant pressure check.',
      category: 'AC Repair & HVAC',
      images: [
        'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1000&q=80',
      ],
      price: 599,
      durationMinutes: 60,
      provider: providers[0]._id,
      city: 'Bengaluru',
      ratingAverage: 4.9,
      ratingCount: 142,
      whatsIncluded: [
        'Indoor cooling coil & filter foam jet wash',
        'Outdoor condenser pressure cleaning',
        'Airflow & thermostat temperature check',
        '30-day service warranty',
      ],
      whatsExcluded: ['Spare parts or gas refilling if required'],
    },
    {
      title: 'Commercial HVAC Duct Cleaning & Sanitization',
      description:
        'Robotic and HEPA-filtered HVAC duct cleaning for offices, clinics, and modern apartments to improve indoor air quality.',
      category: 'Commercial Maintenance',
      images: [
        'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80',
      ],
      price: 2499,
      durationMinutes: 150,
      provider: providers[0]._id,
      city: 'Delhi NCR',
      ratingAverage: 4.8,
      ratingCount: 64,
      whatsIncluded: [
        'Supply & return duct vacuuming',
        'Anti-microbial fogging treatment',
        'Before & after inspection report',
      ],
      whatsExcluded: ['Ductwork structural replacement'],
    },
    {
      title: 'Bathroom & Kitchen Leakage Plumbing Repair',
      description:
        'Fast diagnosis and repair for concealed pipe leaks, mixer taps, flush tanks, and sink drainage blockages.',
      category: 'Plumbing',
      images: [
        'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1000&q=80',
      ],
      price: 349,
      durationMinutes: 45,
      provider: providers[1]._id,
      city: 'Bengaluru',
      ratingAverage: 4.7,
      ratingCount: 98,
      whatsIncluded: ['Leakage inspection & sealing', 'Tap/valve washer replacement', 'Cleanup after work'],
      whatsExcluded: ['New sanitaryware or branded fittings'],
    },
    {
      title: 'Residential Electrical Wiring & MCB Upgrade',
      description:
        'Certified electrician for switchboard installation, MCB/RCCB tripping diagnosis, ceiling fan mounting, and inverter wiring.',
      category: 'Electrical',
      images: [
        'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1000&q=80',
      ],
      price: 399,
      durationMinutes: 60,
      provider: providers[1]._id,
      city: 'Hyderabad',
      ratingAverage: 4.8,
      ratingCount: 115,
      whatsIncluded: ['Safety earthing & load check', 'Switch/MCB installation', 'Wiring insulation check'],
      whatsExcluded: ['Heavy wall chiseling'],
    },
    {
      title: 'Full Home Deep Cleaning (2 BHK / 3 BHK)',
      description:
        'Thorough floor scrubbing, bathroom descaling, kitchen chimney & cabinet degreasing, and sofa vacuuming by trained staff.',
      category: 'Home Cleaning',
      images: [
        'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1000&q=80',
      ],
      price: 1999,
      durationMinutes: 240,
      provider: providers[2]._id,
      city: 'Mumbai',
      ratingAverage: 4.9,
      ratingCount: 210,
      whatsIncluded: ['Non-toxic eco-friendly chemicals', '3-person trained crew', 'Kitchen & bathroom sanitization'],
      whatsExcluded: ['Exterior high-rise glass cleaning'],
    },
    {
      title: 'Washing Machine & Refrigerator Repair',
      description:
        'Doorstep troubleshooting for front-load/top-load washing machines, inverter refrigerators, and microwave ovens.',
      category: 'Appliance Repair',
      images: [
        'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1000&q=80',
      ],
      price: 449,
      durationMinutes: 60,
      provider: providers[1]._id,
      city: 'Pune',
      ratingAverage: 4.7,
      ratingCount: 77,
      whatsIncluded: ['Complete PCB & motor diagnostic', 'Drain pump cleaning', '90-day repair warranty'],
      whatsExcluded: ['OEM replacement spare parts'],
    },
    {
      title: 'Interior Wall Painting & Waterproofing',
      description:
        'Dust-free mechanized wall sanding, Asian Paints/Berger primer & emulsion coat, and damp-proof treatment.',
      category: 'Painting',
      images: [
        'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=1000&q=80',
      ],
      price: 1499,
      durationMinutes: 180,
      provider: providers[2]._id,
      city: 'Bengaluru',
      ratingAverage: 4.8,
      ratingCount: 53,
      whatsIncluded: ['Furniture masking & floor cover', 'Putty touch-up & 2 coats', 'Post-paint cleanup'],
      whatsExcluded: ['Premium texture paint material'],
    },
    {
      title: 'Custom Carpentry & Modular Furniture Repair',
      description:
        'Hinge replacement, wardrobe sliding channel alignment, door lock installation, and wooden shelf mounting.',
      category: 'Carpentry',
      images: [
        'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1000&q=80',
      ],
      price: 499,
      durationMinutes: 60,
      provider: providers[1]._id,
      city: 'Mumbai',
      ratingAverage: 4.8,
      ratingCount: 89,
      whatsIncluded: ['Precision alignment & hardware fitting', 'Drill & wall anchor mounting'],
      whatsExcluded: ['Timber & custom hardware cost'],
    },
  ];

  const createdServices = await Service.create(servicesData);

  const completedBooking = await Booking.create({
    customer: customer._id,
    provider: providers[0]._id,
    service: createdServices[0]._id,
    bookingDate: '2026-12-20',
    timeSlot: '10:30 AM',
    addressSnapshot: {
      label: 'Home',
      line1: '402, Emerald Heights, Indiranagar 100ft Rd',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560038',
    },
    priceSnapshot: 599,
    amountPaise: 59900,
    status: 'completed',
    paymentStatus: 'paid',
  });

  await Payment.create({
    booking: completedBooking._id,
    customer: customer._id,
    provider: providers[0]._id,
    amount: 59900,
    currency: 'INR',
    gateway: 'sandbox',
    gatewayOrderId: 'order_seed_001',
    gatewayPaymentId: 'pay_seed_001',
    status: 'paid',
  });

  await Review.create({
    customer: customer._id,
    provider: providers[0]._id,
    service: createdServices[0]._id,
    booking: completedBooking._id,
    rating: 5,
    comment: 'Rajesh arrived right on time and did a super clean jet wash. Cooling improved immediately!',
  });

  console.log('Seed completed!');
  console.log('Demo accounts (password: Password@123):');
  console.log('  Admin:    ', admin.email);
  console.log('  Customer: ', customer.email);
  console.log('  Provider: ', providers[0].email);

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
