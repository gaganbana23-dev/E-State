import express from 'express';
import {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} from '../controllers/wishlistController.js';
import { protect } from '../middleware/authMiddleware.js';
import { idParamValidation } from '../middleware/validateMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/', getWishlist);
router.post('/:propertyId', idParamValidation('propertyId'), addToWishlist);
router.delete('/:propertyId', idParamValidation('propertyId'), removeFromWishlist);

export default router;
