import { createUser, findUserByEmail, verifyPassword } from '../models/User.js';
import ApiError from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { generateToken } from '../utils/generateToken.js';
import { uploadedFileUrl } from '../utils/uploadedFiles.js';

const cookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: process.env.COOKIE_SAME_SITE || (process.env.NODE_ENV === 'production' ? 'none' : 'lax'),
  path: '/api',
});

function setAuthCookie(res, token) {
  res.cookie('estatehub_token', token, cookieOptions());
}

function sanitizeUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    profileImage: user.profileImage,
    isActive: user.isActive,
    createdAt: user.createdAt,
  };
}

/**
 * @desc    Register a new user or property owner
 * @route   POST /api/auth/register
 * @access  Public
 */
export const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone, role } = req.body;

  const existing = await findUserByEmail(email);
  if (existing) {
    throw new ApiError(409, 'An account with this email already exists.');
  }

  let profileImage = '';
  if (req.file) {
    profileImage = uploadedFileUrl(req.file);
  }

  const user = await createUser({
    name,
    email,
    password,
    phone: phone || '',
    role: role === 'owner' ? 'owner' : 'user',
    profileImage,
  });

  setAuthCookie(res, generateToken(user._id, user.role));

  res.status(201).json({
    success: true,
    message: 'Account registered successfully.',
    user: sanitizeUser(user),
  });
});

/**
 * @desc    Authenticate user and return JWT
 * @route   POST /api/auth/login
 * @access  Public
 */
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await findUserByEmail(email);
  if (!user) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  if (!user.isActive) {
    throw new ApiError(403, 'Your account has been suspended. Contact support.');
  }

  const isMatch = await verifyPassword(password, user.passwordHash);
  if (!isMatch) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  setAuthCookie(res, generateToken(user._id, user.role));

  res.status(200).json({
    success: true,
    message: 'Signed in successfully.',
    user: sanitizeUser(user),
  });
});

export const logout = asyncHandler(async (req, res) => {
  res.clearCookie('estatehub_token', cookieOptions());
  res.status(200).json({ success: true, message: 'Signed out successfully.' });
});

/**
 * @desc    Get currently authenticated user profile
 * @route   GET /api/auth/me
 * @access  Private
 */
export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    user: sanitizeUser(req.user),
  });
});
