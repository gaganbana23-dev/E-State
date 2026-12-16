import { countUsers, listUsers, updateUserActive } from '../models/User.js';
import {
  countProperties,
  listAdminProperties,
  portfolioValue,
} from '../models/Property.js';
import { countInquiries, listInquiries } from '../models/Inquiry.js';
import ApiError from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

/**
 * @desc    Get platform-wide analytics for Admin Dashboard
 * @route   GET /api/admin/stats
 * @access  Private (admin)
 */
export const getAdminStats = asyncHandler(async (req, res) => {
  const [totalUsers, totalOwners, totalPortfolioValue, totalCount, totalPropertyCount, approvedCount, pendingCount, archivedCount, inquiryCount] =
    await Promise.all([
      countUsers('user'),
      countUsers('owner'),
      portfolioValue(),
      countUsers(),
      countProperties(),
      countProperties('Approved'),
      countProperties('Pending'),
      countProperties('Archived'),
      countInquiries(),
    ]);

  res.status(200).json({
    success: true,
    data: {
      users: {
        buyers: totalUsers,
        owners: totalOwners,
        total: totalCount,
      },
      properties: {
        total: totalPropertyCount,
        approved: approvedCount,
        pending: pendingCount,
        archived: archivedCount,
      },
      inquiries: {
        total: inquiryCount,
      },
      totalPortfolioValue,
    },
  });
});

/**
 * @desc    List all registered users for Admin management
 * @route   GET /api/admin/users
 * @access  Private (admin)
 */
export const getAdminUsers = asyncHandler(async (req, res) => {
  const users = await listUsers(req.query);

  res.status(200).json({
    success: true,
    count: users.length,
    data: users,
  });
});

export const setAdminUserStatus = asyncHandler(async (req, res) => {
  const user = await updateUserActive(req.params.id, req.body.isActive);
  if (!user) throw new ApiError(404, 'User not found.');

  res.status(200).json({ success: true, data: user });
});

/**
 * @desc    List all properties across every status for Admin moderation
 * @route   GET /api/admin/properties
 * @access  Private (admin)
 */
export const getAdminProperties = asyncHandler(async (req, res) => {
  const properties = await listAdminProperties(req.query);

  res.status(200).json({
    success: true,
    count: properties.length,
    data: properties,
  });
});

export const getAdminInquiries = asyncHandler(async (req, res) => {
  const inquiries = await listInquiries({ role: 'admin' });
  res.status(200).json({ success: true, count: inquiries.length, data: inquiries });
});
