import { Request, Response } from 'express';
import { Notification } from '../models/Notification';
import { asyncHandler } from '../utils/asyncHandler';

export const getMyNotifications = asyncHandler(async (req: Request, res: Response) => {
  const notifications = await Notification.find({ user: req.user!.id })
    .sort({ createdAt: -1 })
    .limit(30);
  const unreadCount = await Notification.countDocuments({ user: req.user!.id, read: false });
  res.json({ success: true, notifications, unreadCount });
});

export const markAsRead = asyncHandler(async (req: Request, res: Response) => {
  await Notification.findOneAndUpdate(
    { _id: req.params.id, user: req.user!.id },
    { read: true }
  );
  res.json({ success: true });
});

export const markAllAsRead = asyncHandler(async (req: Request, res: Response) => {
  await Notification.updateMany({ user: req.user!.id, read: false }, { read: true });
  res.json({ success: true });
});
