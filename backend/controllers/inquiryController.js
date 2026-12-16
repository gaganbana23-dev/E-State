import {
  createInquiry as insertInquiry,
  findInquiryById,
  listInquiries,
  updateInquiryStatus as saveInquiryStatus,
} from '../models/Inquiry.js';
import { findPropertyById } from '../models/Property.js';
import ApiError from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

/**
 * @desc    Submit a new property inquiry
 * @route   POST /api/inquiries
 * @access  Private
 */
export const createInquiry = asyncHandler(async (req, res) => {
  const { property: propertyId, message, contactDetails } = req.body;

  const property = await findPropertyById(propertyId);
  if (!property) {
    throw new ApiError(404, 'Property not found.');
  }

  if (property.status !== 'Approved') {
    throw new ApiError(404, 'Property not found.');
  }

  const inquiry = await insertInquiry({
    user: req.user._id,
    property: property._id,
    owner: property.owner._id,
    message,
    contactDetails,
  });

  res.status(201).json({
    success: true,
    message: 'Inquiry submitted successfully.',
    data: inquiry,
  });
});

/**
 * @desc    Get inquiries scoped by user role (user, owner, or admin)
 * @route   GET /api/inquiries
 * @access  Private
 */
export const getInquiries = asyncHandler(async (req, res) => {
  const inquiries = await listInquiries({ role: req.user.role, userId: req.user._id });

  res.status(200).json({
    success: true,
    count: inquiries.length,
    data: inquiries,
  });
});

/**
 * @desc    Update inquiry status (owner of property or admin)
 * @route   PATCH /api/inquiries/:id
 * @access  Private (owner, admin)
 */
export const updateInquiryStatus = asyncHandler(async (req, res) => {
  const inquiry = await findInquiryById(req.params.id);
  if (!inquiry) {
    throw new ApiError(404, 'Inquiry not found.');
  }

  const isPropertyOwner = inquiry.owner._id.toString() === req.user._id.toString();
  const isAdmin = req.user.role === 'admin';

  if (!isPropertyOwner && !isAdmin) {
    throw new ApiError(403, 'You are not authorized to update this inquiry.');
  }

  const updatedInquiry = await saveInquiryStatus(req.params.id, req.body.status);

  res.status(200).json({
    success: true,
    message: 'Inquiry status updated.',
    data: updatedInquiry,
  });
});
