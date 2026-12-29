import { Router } from 'express';
import {
  createPaymentOrder,
  verifyPayment,
  handleRazorpayWebhook,
  getMyPayments,
} from '../controllers/paymentController';
import { protect } from '../middleware/auth';
import { validateBody } from '../middleware/validate';
import { verifyPaymentSchema } from '../validators/bookingValidator';

const router = Router();

router.post('/webhook', handleRazorpayWebhook);
router.post('/create-order', protect, createPaymentOrder);
router.post('/verify', protect, validateBody(verifyPaymentSchema), verifyPayment);
router.get('/my', protect, getMyPayments);

export default router;
