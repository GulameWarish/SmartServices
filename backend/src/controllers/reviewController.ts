import { Request, Response } from 'express';
import { Booking } from '../models/Booking';
import { Review } from '../models/Review';
import { Service } from '../models/Service';
import { AppError } from '../utils/appError';
import { asyncHandler } from '../utils/asyncHandler';

export const createReview = asyncHandler(async (req: Request, res: Response) => {
  const { bookingId, rating, comment } = req.body;

  const booking = await Booking.findById(bookingId);
  if (!booking) throw new AppError('Booking not found.', 404);

  if (String(booking.customer) !== req.user!.id) {
    throw new AppError('You can only review your own bookings.', 403);
  }

  if (booking.status !== 'completed') {
    throw new AppError('You can only review a completed service.', 400);
  }

  const existing = await Review.findOne({ booking: booking._id });
  if (existing) {
    throw new AppError('You have already reviewed this booking.', 409);
  }

  const review = await Review.create({
    customer: req.user!.id,
    provider: booking.provider,
    service: booking.service,
    booking: booking._id,
    rating,
    comment,
  });

  // Recalculate service rating average
  const stats = await Review.aggregate([
    { $match: { service: booking.service } },
    {
      $group: {
        _id: '$service',
        avgRating: { $avg: '$rating' },
        count: { $sum: 1 },
      },
    },
  ]);

  if (stats.length > 0) {
    await Service.findByIdAndUpdate(booking.service, {
      ratingAverage: Math.round(stats[0].avgRating * 10) / 10,
      ratingCount: stats[0].count,
    });
  }

  res.status(201).json({ success: true, review });
});

export const getProviderReviews = asyncHandler(async (req: Request, res: Response) => {
  const reviews = await Review.find({ provider: req.user!.id })
    .populate('customer', 'name profileImage')
    .populate('service', 'title category')
    .sort({ createdAt: -1 });

  res.json({ success: true, reviews });
});
