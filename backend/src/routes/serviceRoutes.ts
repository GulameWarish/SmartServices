import { Router } from 'express';
import {
  listServices,
  listCategories,
  getProviderProfile,
  getServiceById,
  getMyServices,
  createService,
  updateService,
  deleteService,
} from '../controllers/serviceController';
import { protect, authorize } from '../middleware/auth';
import { validateBody } from '../middleware/validate';
import { createServiceSchema, updateServiceSchema } from '../validators/serviceValidator';

const router = Router();

router.get('/', listServices);
router.get('/categories', listCategories);
router.get('/providers/:providerId', getProviderProfile);
router.get('/my', protect, authorize('provider', 'admin'), getMyServices);
router.get('/:id', getServiceById);

router.post('/', protect, authorize('provider', 'admin'), validateBody(createServiceSchema), createService);
router.patch('/:id', protect, authorize('provider', 'admin'), validateBody(updateServiceSchema), updateService);
router.delete('/:id', protect, authorize('provider', 'admin'), deleteService);

export default router;
