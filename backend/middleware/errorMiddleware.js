import multer from 'multer';
import ApiError from '../utils/ApiError.js';

/**
 * Catch unknown API routes.
 */
export function notFoundHandler(req, res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

/**
 * Centralized Express error handler.
 */
export function errorHandler(err, req, res, next) {
  let statusCode = err.statusCode || err.status || 500;
  let message = err.message || 'Internal Server Error';
  let errors = err.errors || [];

  if (err.code === 11000) {
    statusCode = 409;
    message = 'An account or record with this value already exists.';
  } else if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'The submitted data violates a database constraint.';
  } else if (err.name === 'CastError') {
    statusCode = 400;
    message = 'The submitted ID is invalid.';
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid authentication token.';
  }

  if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Authentication token has expired. Please log in again.';
  }

  // Multer upload errors
  if (err instanceof multer.MulterError) {
    statusCode = 400;
    message = `File upload error: ${err.message}`;
  }

  if (process.env.NODE_ENV === 'development' && statusCode >= 500) {
    console.error('[EstateHub API Error]', err);
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(errors.length > 0 && { errors }),
    ...(process.env.NODE_ENV === 'development' && statusCode >= 500 && { stack: err.stack }),
  });
}
