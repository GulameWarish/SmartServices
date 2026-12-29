import { Request, Response } from 'express';
import { Service, SERVICE_CATEGORIES } from '../models/Service';
import { Review } from '../models/Review';
import { User } from '../models/User';
import { AppError } from '../utils/appError';
import { asyncHandler } from '../utils/asyncHandler';

const DEFAULT_CATEGORY_IMAGES: Record<string, string> = {
  'AC Repair & Service':
    'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1000&q=80',
  Electrician:
    'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1000&q=80',
  Plumbing:
    'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1000&q=80',
  'Home Cleaning':
    'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1000&q=80',
  'Deep Cleaning':
    'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1000&q=80',
  Painting:
    'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=1000&q=80',
  Carpentry:
    'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1000&q=80',
  'Appliance Repair':
    'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1000&q=80',
  'Pest Control':
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80',
  'CCTV Installation':
    'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1000&q=80',
  'HVAC Maintenance':
    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80',
  'Commercial Maintenance':
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80',
  'Water Purifier Service':
    'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=1000&q=80',
  'Washing Machine Repair':
    'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=1000&q=80',
  'Refrigerator Repair':
    'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=1000&q=80',
};

export const listServices = asyncHandler(async (req: Request, res: Response) => {
  const {
    q,
    category,
    city,
    minPrice,
    maxPrice,
    minRating,
    sort = 'popular',
    page = '1',
    limit = '12',
  } = req.query as Record<string, string>;

  const filter: Record<string, unknown> = { isActive: true };

  if (q && q.trim()) {
    const regex = new RegExp(q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ title: regex }, { description: regex }, { category: regex }, { city: regex }];
  }

  if (category && category !== 'all') {
    filter.category = category;
  }

  if (city && city !== 'all') {
    filter.city = new RegExp(city.trim(), 'i');
  }

  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) (filter.price as Record<string, number>).$gte = Number(minPrice);
    if (maxPrice) (filter.price as Record<string, number>).$lte = Number(maxPrice);
  }

  if (minRating) {
    filter.ratingAverage = { $gte: Number(minRating) };
  }

  const sortMap: Record<string, Record<string, 1 | -1>> = {
    popular: { ratingCount: -1, ratingAverage: -1 },
    price_asc: { price: 1 },
    price_desc: { price: -1 },
    rating: { ratingAverage: -1 },
    newest: { createdAt: -1 },
  };

  const pageNum = Math.max(1, Number(page) || 1);
  const limitNum = Math.min(50, Math.max(1, Number(limit) || 12));
  const skip = (pageNum - 1) * limitNum;

  const [services, total] = await Promise.all([
    Service.find(filter)
      .populate('provider', 'name businessName profileImage isVerifiedProvider city')
      .sort(sortMap[sort] || sortMap.popular)
      .skip(skip)
      .limit(limitNum),
    Service.countDocuments(filter),
  ]);

  res.json({
    success: true,
    services,
    categories: SERVICE_CATEGORIES,
    pagination: {
      total,
      page: pageNum,
      limit: limitNum,
      pages: Math.ceil(total / limitNum),
    },
  });
});

export const getServiceById = asyncHandler(async (req: Request, res: Response) => {
  const service = await Service.findById(req.params.id).populate(
    'provider',
    'name businessName profileImage bio isVerifiedProvider serviceAreas createdAt'
  );

  if (!service) {
    throw new AppError('Service not found.', 404);
  }

  const reviews = await Review.find({ service: service._id })
    .populate('customer', 'name profileImage')
    .sort({ createdAt: -1 })
    .limit(20);

  res.json({ success: true, service, reviews });
});

export const listCategories = asyncHandler(async (_req: Request, res: Response) => {
  const categories = SERVICE_CATEGORIES.map((name) => ({
    name,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    image: DEFAULT_CATEGORY_IMAGES[name],
  }));
  res.json({ success: true, categories });
});

export const getProviderProfile = asyncHandler(async (req: Request, res: Response) => {
  const provider = await User.findOne({ _id: req.params.providerId, role: 'provider' }).select(
    'name businessName bio profileImage serviceAreas isVerifiedProvider createdAt'
  );
  if (!provider) throw new AppError('Service provider not found.', 404);

  const [services, reviews] = await Promise.all([
    Service.find({ provider: provider._id, isActive: true }).sort({ ratingAverage: -1 }),
    Review.find({ provider: provider._id })
      .populate('customer', 'name profileImage')
      .populate('service', 'title')
      .sort({ createdAt: -1 })
      .limit(20),
  ]);

  res.json({ success: true, provider, services, reviews });
});

export const getMyServices = asyncHandler(async (req: Request, res: Response) => {
  const services = await Service.find({ provider: req.user!.id }).sort({ createdAt: -1 });
  res.json({ success: true, services });
});

export const createService = asyncHandler(async (req: Request, res: Response) => {
  const images =
    req.body.images && req.body.images.length > 0
      ? req.body.images
      : [DEFAULT_CATEGORY_IMAGES[req.body.category] || DEFAULT_CATEGORY_IMAGES['Home Cleaning']];

  const service = await Service.create({
    ...req.body,
    images,
    provider: req.user!.id,
  });

  res.status(201).json({ success: true, service });
});

export const updateService = asyncHandler(async (req: Request, res: Response) => {
  const service = await Service.findById(req.params.id);
  if (!service) throw new AppError('Service not found.', 404);

  if (String(service.provider) !== req.user!.id && req.user!.role !== 'admin') {
    throw new AppError('You are not authorized to update this service.', 403);
  }

  Object.assign(service, req.body);
  await service.save();

  res.json({ success: true, service });
});

export const deleteService = asyncHandler(async (req: Request, res: Response) => {
  const service = await Service.findById(req.params.id);
  if (!service) throw new AppError('Service not found.', 404);

  if (String(service.provider) !== req.user!.id && req.user!.role !== 'admin') {
    throw new AppError('You are not authorized to delete this service.', 403);
  }

  await service.deleteOne();
  res.json({ success: true, message: 'Service removed successfully.' });
});
