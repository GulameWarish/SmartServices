import crypto from 'crypto';
import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { User } from '../models/User';
import { AppError } from '../utils/appError';
import { asyncHandler } from '../utils/asyncHandler';

function signToken(id: string, role: string): string {
  return jwt.sign({ id, role }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn as jwt.SignOptions['expiresIn'],
  });
}

export const register = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, password, role, phone, businessName } = req.body;

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    throw new AppError('An account with this email already exists.', 409);
  }

  const user = await User.create({
    name,
    email: email.toLowerCase(),
    password,
    role: role === 'provider' ? 'provider' : 'customer',
    phone,
    businessName: role === 'provider' ? businessName || `${name} Services` : undefined,
    isVerifiedProvider: false,
  });

  const token = signToken(String(user._id), user.role);

  res.status(201).json({
    success: true,
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      businessName: user.businessName,
      isVerifiedProvider: user.isVerifiedProvider,
    },
  });
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    throw new AppError('Invalid email or password.', 401);
  }

  if (!user.isActive) {
    throw new AppError('Your account has been deactivated. Contact support.', 403);
  }

  const token = signToken(String(user._id), user.role);

  res.json({
    success: true,
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      profileImage: user.profileImage,
      businessName: user.businessName,
      isVerifiedProvider: user.isVerifiedProvider,
      addresses: user.addresses,
      favourites: user.favourites,
    },
  });
});

export const getMe = asyncHandler(async (req: Request, res: Response) => {
  const user = await User.findById(req.user!.id).populate('favourites');
  if (!user) {
    throw new AppError('User not found.', 404);
  }
  res.json({ success: true, user });
});

export const updateProfile = asyncHandler(async (req: Request, res: Response) => {
  const user = await User.findByIdAndUpdate(
    req.user!.id,
    { $set: req.body },
    { new: true, runValidators: true }
  );
  if (!user) throw new AppError('User not found.', 404);
  res.json({ success: true, user });
});

export const addAddress = asyncHandler(async (req: Request, res: Response) => {
  const user = await User.findById(req.user!.id);
  if (!user) throw new AppError('User not found.', 404);

  if (req.body.isDefault) {
    user.addresses.forEach((a) => {
      a.isDefault = false;
    });
  }
  user.addresses.push(req.body);
  await user.save();

  res.status(201).json({ success: true, addresses: user.addresses });
});

export const deleteAddress = asyncHandler(async (req: Request, res: Response) => {
  const user = await User.findById(req.user!.id);
  if (!user) throw new AppError('User not found.', 404);

  user.addresses = user.addresses.filter((a) => String(a._id) !== req.params.addressId);
  await user.save();

  res.json({ success: true, addresses: user.addresses });
});

export const toggleFavourite = asyncHandler(async (req: Request, res: Response) => {
  const { serviceId } = req.params;
  const user = await User.findById(req.user!.id);
  if (!user) throw new AppError('User not found.', 404);

  const exists = user.favourites.some((id) => String(id) === serviceId);
  if (exists) {
    user.favourites = user.favourites.filter((id) => String(id) !== serviceId);
  } else {
    user.favourites.push(serviceId as unknown as typeof user.favourites[number]);
  }
  await user.save();

  res.json({ success: true, favourites: user.favourites, isFavourite: !exists });
});

export const forgotPassword = asyncHandler(async (req: Request, res: Response) => {
  const user = await User.findOne({ email: req.body.email.toLowerCase() });
  if (!user) {
    // Do not reveal account existence
    return res.json({
      success: true,
      message: 'If an account exists for that email, reset instructions have been generated.',
    });
  }

  const rawToken = crypto.randomBytes(24).toString('hex');
  user.resetPasswordToken = crypto.createHash('sha256').update(rawToken).digest('hex');
  user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000);
  await user.save({ validateBeforeSave: false });

  res.json({
    success: true,
    message: 'Password reset token generated. Valid for 15 minutes.',
    ...(env.nodeEnv !== 'production' && { devResetToken: rawToken }),
  });
});

export const resetPassword = asyncHandler(async (req: Request, res: Response) => {
  const hashedToken = crypto.createHash('sha256').update(req.body.token).digest('hex');
  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: new Date() },
  }).select('+password');

  if (!user) {
    throw new AppError('Reset token is invalid or has expired.', 400);
  }

  user.password = req.body.password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  res.json({ success: true, message: 'Password updated successfully. You can now log in.' });
});
