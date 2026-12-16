import express from 'express';
import {
  createInquiry,
  getInquiries,
  updateInquiryStatus,
} from '../controllers/inquiryController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import {
  createInquiryValidation,
  updateInquiryStatusValidation,
  idParamValidation,
} from '../middleware/validateMiddleware.js';

const router = express.Router();

router.use(protect);

router.post('/', createInquiryValidation, createInquiry);
router.get('/', getInquiries);
router.get('/buyer', authorize('user'), getInquiries);
router.get('/owner', authorize('owner'), getInquiries);
router.patch(
  '/:id',
  authorize('owner', 'admin'),
  idParamValidation('id'),
  updateInquiryStatusValidation,
  updateInquiryStatus
);
router.patch(
  '/:id/status',
  authorize('owner', 'admin'),
  idParamValidation('id'),
  updateInquiryStatusValidation,
  updateInquiryStatus
);

export default router;
