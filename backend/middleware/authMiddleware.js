import jwt from 'jsonwebtoken';
import { findUserById } from '../models/User.js';
import ApiError from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

function getToken(req) {
  const authorization = req.headers.authorization;
  if (authorization?.startsWith('Bearer ')) {
    const bearerToken = authorization.slice(7).trim();
    if (bearerToken) return bearerToken;
  }

  const cookie = req.headers.cookie
    ?.split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith('estatehub_token='));
  if (!cookie) return null;

  try {
    return decodeURIComponent(cookie.slice('estatehub_token='.length));
  } catch {
    return null;
  }
}

/**
 * Protect private routes — verifies Bearer JWT and attaches active req.user.
 */
export const protect = asyncHandler(async (req, res, next) => {
  const token = getToken(req);
  if (!token) throw new ApiError(401, 'Authentication required.');
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  const user = await findUserById(decoded.id);
  if (!user) {
    throw new ApiError(401, 'Account associated with this token no longer exists.');
  }

  if (!user.isActive) {
    throw new ApiError(403, 'Your account has been suspended. Contact support.');
  }

  req.user = user;
  next();
});

/**
 * Optional auth — attaches req.user if valid Bearer token is present, otherwise continues.
 */
export const optionalAuth = async (req, res, next) => {
  try {
    const token = getToken(req);
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await findUserById(decoded.id);
      if (user && user.isActive) {
        req.user = user;
      }
    }
  } catch {
    // Ignore invalid optional token on public endpoints
  }
  next();
};

/**
 * Restrict route access to specific user roles.
 */
export function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return next(new ApiError(401, 'Authentication required.'));
    }
    if (!allowedRoles.includes(req.user.role)) {
      return next(
        new ApiError(
          403,
          `Access denied. Role '${req.user.role}' is not authorized to perform this action.`
        )
      );
    }
    next();
  };
}
