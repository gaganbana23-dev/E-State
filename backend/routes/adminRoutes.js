import express from 'express';
import {
  getAdminStats,
  getAdminUsers,
  getAdminProperties,
  getAdminInquiries,
  setAdminUserStatus,
} from '../controllers/adminController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { idParamValidation, updateUserStatusValidation } from '../middleware/validateMiddleware.js';

const router = express.Router();

router.use(protect, authorize('admin'));

router.get('/stats', getAdminStats);
router.get('/dashboard', getAdminStats);
router.get('/users', getAdminUsers);
router.patch('/users/:id/status', idParamValidation('id'), updateUserStatusValidation, setAdminUserStatus);
router.get('/properties', getAdminProperties);
router.get('/inquiries', getAdminInquiries);

export default router;
