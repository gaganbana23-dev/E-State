import {
  addWishlistProperty,
  getWishlist as loadWishlist,
  removeWishlistProperty,
} from '../models/Wishlist.js';
import { findPropertyById } from '../models/Property.js';
import ApiError from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

/**
 * @desc    Get logged-in user's wishlist
 * @route   GET /api/wishlist
 * @access  Private
 */
export const getWishlist = asyncHandler(async (req, res) => {
  const wishlist = await loadWishlist(req.user._id);

  res.status(200).json({
    success: true,
    count: wishlist.properties.length,
    data: wishlist,
  });
});

/**
 * @desc    Add a property to wishlist
 * @route   POST /api/wishlist/:propertyId
 * @access  Private
 */
export const addToWishlist = asyncHandler(async (req, res) => {
  const { propertyId } = req.params;

  const property = await findPropertyById(propertyId);
  if (!property) {
    throw new ApiError(404, 'Property not found.');
  }

  if (property.status !== 'Approved') {
    throw new ApiError(404, 'Property not found.');
  }

  const wishlist = await addWishlistProperty(req.user._id, propertyId);

  res.status(200).json({
    success: true,
    message: 'Property added to wishlist.',
    count: wishlist.properties.length,
    data: wishlist,
  });
});

/**
 * @desc    Remove a property from wishlist
 * @route   DELETE /api/wishlist/:propertyId
 * @access  Private
 */
export const removeFromWishlist = asyncHandler(async (req, res) => {
  const { propertyId } = req.params;

  const wishlist = await removeWishlistProperty(req.user._id, propertyId);

  res.status(200).json({
    success: true,
    message: 'Property removed from wishlist.',
    count: wishlist.properties.length,
    data: wishlist,
  });
});
