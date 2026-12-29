import { Router } from 'express';
import { createReview, getProviderReviews } from '../controllers/reviewController';
import { protect, authorize } from '../middleware/auth';
import { validateBody } from '../middleware/validate';
import { createReviewSchema } from '../validators/bookingValidator';

const router = Router();

router.post('/', protect, authorize('customer'), validateBody(createReviewSchema), createReview);
router.get('/provider', protect, authorize('provider', 'admin'), getProviderReviews);

export default router;
