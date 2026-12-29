import { Router } from 'express';
import {
  register,
  login,
  getMe,
  updateProfile,
  addAddress,
  deleteAddress,
  toggleFavourite,
  forgotPassword,
  resetPassword,
} from '../controllers/authController';
import { protect } from '../middleware/auth';
import { validateBody } from '../middleware/validate';
import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  updateProfileSchema,
  addressSchema,
} from '../validators/authValidator';

const router = Router();

router.post('/register', validateBody(registerSchema), register);
router.post('/login', validateBody(loginSchema), login);
router.post('/forgot-password', validateBody(forgotPasswordSchema), forgotPassword);
router.post('/reset-password', validateBody(resetPasswordSchema), resetPassword);

router.get('/me', protect, getMe);
router.patch('/profile', protect, validateBody(updateProfileSchema), updateProfile);
router.post('/addresses', protect, validateBody(addressSchema), addAddress);
router.delete('/addresses/:addressId', protect, deleteAddress);
router.post('/favourites/:serviceId', protect, toggleFavourite);

export default router;
