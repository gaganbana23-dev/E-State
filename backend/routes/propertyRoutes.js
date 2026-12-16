import express from 'express';
import {
  getProperties,
  getPropertySummary,
  getPopularLocations,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
} from '../controllers/propertyController.js';
import { protect, optionalAuth, authorize } from '../middleware/authMiddleware.js';
import { uploadPropertyImages } from '../middleware/uploadMiddleware.js';
import {
  createPropertyValidation,
  updatePropertyValidation,
  idParamValidation,
} from '../middleware/validateMiddleware.js';

const router = express.Router();

router.get('/', optionalAuth, getProperties);
router.get('/summary', getPropertySummary);
router.get('/locations', getPopularLocations);
router.get('/:id', optionalAuth, idParamValidation('id'), getPropertyById);

router.post(
  '/',
  protect,
  authorize('owner', 'admin'),
  uploadPropertyImages,
  createPropertyValidation,
  createProperty
);

router.put(
  '/:id',
  protect,
  authorize('owner', 'admin'),
  idParamValidation('id'),
  uploadPropertyImages,
  updatePropertyValidation,
  updateProperty
);

router.delete(
  '/:id',
  protect,
  authorize('owner', 'admin'),
  idParamValidation('id'),
  deleteProperty
);

export default router;
