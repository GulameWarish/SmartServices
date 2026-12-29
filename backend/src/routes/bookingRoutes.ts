import { Router } from 'express';
import {
  getAvailableSlots,
  createBooking,
  getMyBookings,
  getProviderBookings,
  updateBookingStatus,
} from '../controllers/bookingController';
import { protect, authorize } from '../middleware/auth';
import { validateBody } from '../middleware/validate';
import { createBookingSchema } from '../validators/bookingValidator';

const router = Router();

router.get('/slots', getAvailableSlots);
router.post('/', protect, authorize('customer', 'admin'), validateBody(createBookingSchema), createBooking);
router.get('/my', protect, getMyBookings);
router.get('/provider', protect, authorize('provider', 'admin'), getProviderBookings);
router.patch('/:id/status', protect, updateBookingStatus);

export default router;
