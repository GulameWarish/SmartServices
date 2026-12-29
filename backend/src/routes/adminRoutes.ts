import { Router } from 'express';
import {
  getDashboardStats,
  getUsers,
  toggleUserStatus,
  verifyProvider,
  getAllBookings,
  getAllPayments,
  getAllReviews,
} from '../controllers/adminController';
import { protect, authorize } from '../middleware/auth';

const router = Router();

router.use(protect, authorize('admin'));

router.get('/stats', getDashboardStats);
router.get('/users', getUsers);
router.patch('/users/:id/toggle-status', toggleUserStatus);
router.patch('/providers/:id/verify', verifyProvider);
router.get('/bookings', getAllBookings);
router.get('/payments', getAllPayments);
router.get('/reviews', getAllReviews);

export default router;
