import { Request, Response } from 'express';
import { User } from '../models/User';
import { Service } from '../models/Service';
import { Booking } from '../models/Booking';
import { Payment } from '../models/Payment';
import { Review } from '../models/Review';
import { AppError } from '../utils/appError';
import { asyncHandler } from '../utils/asyncHandler';

export const getDashboardStats = asyncHandler(async (_req: Request, res: Response) => {
  const [
    totalCustomers,
    totalProviders,
    verifiedProviders,
    totalServices,
    totalBookings,
    revenueAgg,
    recentBookings,
  ] = await Promise.all([
    User.countDocuments({ role: 'customer' }),
    User.countDocuments({ role: 'provider' }),
    User.countDocuments({ role: 'provider', isVerifiedProvider: true }),
    Service.countDocuments(),
    Booking.countDocuments(),
    Payment.aggregate([
      { $match: { status: 'paid' } },
      { $group: { _id: null, totalPaise: { $sum: '$amount' } } },
    ]),
    Booking.find()
      .populate('customer', 'name email')
      .populate('provider', 'name businessName')
      .populate('service', 'title category')
      .sort({ createdAt: -1 })
      .limit(8),
  ]);

  const totalRevenuePaise = revenueAgg[0]?.totalPaise || 0;

  res.json({
    success: true,
    stats: {
      totalCustomers,
      totalProviders,
      verifiedProviders,
      totalServices,
      totalBookings,
      totalRevenuePaise,
      totalRevenueInr: Math.round(totalRevenuePaise / 100),
    },
    recentBookings,
  });
});

export const getUsers = asyncHandler(async (req: Request, res: Response) => {
  const { role } = req.query as { role?: string };
  const filter = role && role !== 'all' ? { role } : {};
  const users = await User.find(filter).sort({ createdAt: -1 }).limit(100);
  res.json({ success: true, users });
});

export const toggleUserStatus = asyncHandler(async (req: Request, res: Response) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new AppError('User not found.', 404);
  if (user.role === 'admin') throw new AppError('Cannot deactivate admin accounts.', 400);

  user.isActive = !user.isActive;
  await user.save();
  res.json({ success: true, user });
});

export const verifyProvider = asyncHandler(async (req: Request, res: Response) => {
  const user = await User.findById(req.params.id);
  if (!user || user.role !== 'provider') {
    throw new AppError('Provider not found.', 404);
  }
  user.isVerifiedProvider = !user.isVerifiedProvider;
  await user.save();
  res.json({ success: true, user });
});

export const getAllBookings = asyncHandler(async (_req: Request, res: Response) => {
  const bookings = await Booking.find()
    .populate('customer', 'name email')
    .populate('provider', 'name businessName')
    .populate('service', 'title category price')
    .sort({ createdAt: -1 })
    .limit(100);
  res.json({ success: true, bookings });
});

export const getAllPayments = asyncHandler(async (_req: Request, res: Response) => {
  const payments = await Payment.find()
    .populate('customer', 'name email')
    .populate('provider', 'name businessName')
    .sort({ createdAt: -1 })
    .limit(100);
  res.json({ success: true, payments });
});

export const getAllReviews = asyncHandler(async (_req: Request, res: Response) => {
  const reviews = await Review.find()
    .populate('customer', 'name')
    .populate('service', 'title')
    .sort({ createdAt: -1 })
    .limit(100);
  res.json({ success: true, reviews });
});
