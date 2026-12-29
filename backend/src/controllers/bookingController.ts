import { Request, Response } from 'express';
import { Booking } from '../models/Booking';
import { Service } from '../models/Service';
import { Notification } from '../models/Notification';
import { AppError } from '../utils/appError';
import { asyncHandler } from '../utils/asyncHandler';

export const STANDARD_TIME_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '12:00 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:30 PM',
];

export const getAvailableSlots = asyncHandler(async (req: Request, res: Response) => {
  const { serviceId, date } = req.query as { serviceId?: string; date?: string };
  if (!serviceId || !date) {
    throw new AppError('serviceId and date query parameters are required.', 400);
  }

  const service = await Service.findById(serviceId);
  if (!service) throw new AppError('Service not found.', 404);

  const booked = await Booking.find({
    provider: service.provider,
    bookingDate: date,
    status: { $in: ['pending', 'accepted', 'confirmed', 'in_progress'] },
  }).select('timeSlot');

  const bookedSet = new Set(booked.map((b) => b.timeSlot));
  const slots = STANDARD_TIME_SLOTS.map((slot) => ({
    time: slot,
    available: !bookedSet.has(slot),
  }));

  res.json({ success: true, date, slots });
});

export const createBooking = asyncHandler(async (req: Request, res: Response) => {
  const { serviceId, bookingDate, timeSlot, addressSnapshot, notes } = req.body;

  if (!STANDARD_TIME_SLOTS.includes(timeSlot)) {
    throw new AppError('Invalid time slot selected.', 400);
  }

  const service = await Service.findById(serviceId);
  if (!service || !service.isActive) {
    throw new AppError('Requested service is currently unavailable.', 404);
  }

  if (String(service.provider) === req.user!.id) {
    throw new AppError('Providers cannot book their own service.', 400);
  }

  // Prevent double booking for the provider at the same date & time slot
  const conflict = await Booking.findOne({
    provider: service.provider,
    bookingDate,
    timeSlot,
    status: { $in: ['pending', 'accepted', 'confirmed', 'in_progress'] },
  });

  if (conflict) {
    throw new AppError(
      'This time slot is already booked for the selected provider. Please choose another slot.',
      409
    );
  }

  const booking = await Booking.create({
    customer: req.user!.id,
    provider: service.provider,
    service: service._id,
    bookingDate,
    timeSlot,
    addressSnapshot,
    priceSnapshot: service.price,
    amountPaise: Math.round(service.price * 100),
    status: 'pending',
    paymentStatus: 'pending',
    notes,
  });

  await Notification.create({
    user: service.provider,
    title: 'New Booking Request',
    message: `New booking for "${service.title}" on ${bookingDate} at ${timeSlot}.`,
    type: 'booking',
  });

  const populated = await Booking.findById(booking._id)
    .populate('service', 'title category images price durationMinutes')
    .populate('provider', 'name businessName phone profileImage');

  res.status(201).json({ success: true, booking: populated });
});

export const getMyBookings = asyncHandler(async (req: Request, res: Response) => {
  const bookings = await Booking.find({ customer: req.user!.id })
    .populate('service', 'title category images price durationMinutes city')
    .populate('provider', 'name businessName phone profileImage isVerifiedProvider')
    .sort({ createdAt: -1 });

  res.json({ success: true, bookings });
});

export const getProviderBookings = asyncHandler(async (req: Request, res: Response) => {
  const bookings = await Booking.find({ provider: req.user!.id })
    .populate('service', 'title category images price durationMinutes')
    .populate('customer', 'name email phone profileImage')
    .sort({ createdAt: -1 });

  res.json({ success: true, bookings });
});

export const updateBookingStatus = asyncHandler(async (req: Request, res: Response) => {
  const { status, cancellationReason } = req.body as {
    status: 'accepted' | 'confirmed' | 'rejected' | 'in_progress' | 'completed' | 'cancelled';
    cancellationReason?: string;
  };

  const booking = await Booking.findById(req.params.id).populate('service', 'title');
  if (!booking) throw new AppError('Booking not found.', 404);

  const isCustomer = String(booking.customer) === req.user!.id;
  const isProvider = String(booking.provider) === req.user!.id;
  const isAdmin = req.user!.role === 'admin';

  if (!isCustomer && !isProvider && !isAdmin) {
    throw new AppError('Not authorized to update this booking.', 403);
  }

  if (status === 'cancelled') {
    if (!isCustomer && !isAdmin) {
      throw new AppError('Only the customer or admin can cancel a booking.', 403);
    }
    if (['completed', 'cancelled', 'rejected'].includes(booking.status)) {
      throw new AppError(`Cannot cancel a booking that is already ${booking.status}.`, 400);
    }
    booking.status = 'cancelled';
    booking.cancellationReason = cancellationReason || 'Cancelled by customer';
    if (booking.paymentStatus === 'paid') {
      booking.paymentStatus = 'refunded';
    }
  } else {
    if (!isProvider && !isAdmin) {
      throw new AppError('Only the assigned provider or admin can update job status.', 403);
    }
    booking.status = status;
  }

  await booking.save();

  const notifyUserId = isCustomer ? booking.provider : booking.customer;
  await Notification.create({
    user: notifyUserId,
    title: 'Booking Status Updated',
    message: `Booking status is now "${booking.status}".`,
    type: 'booking',
  });

  res.json({ success: true, booking });
});
