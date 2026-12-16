import { body, param, validationResult } from 'express-validator';
import ApiError from '../utils/ApiError.js';

export function handleValidationErrors(req, res, next) {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    const formatted = result.array().map((err) => ({
      field: err.path,
      message: err.msg,
    }));
    return next(new ApiError(400, formatted[0].message, formatted));
  }
  next();
}

export const registerValidation = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 80 })
    .withMessage('Name must be between 2 and 80 characters'),
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
  body('phone')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ min: 7, max: 25 })
    .withMessage('Phone number must be between 7 and 25 characters'),
  body('role')
    .optional()
    .isIn(['user', 'owner'])
    .withMessage('Public registration only allows user or owner roles'),
  handleValidationErrors,
];

export const loginValidation = [
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
  handleValidationErrors,
];

export const createPropertyValidation = [
  body('title')
    .trim()
    .isLength({ min: 4, max: 140 })
    .withMessage('Title must be between 4 and 140 characters'),
  body('description')
    .trim()
    .isLength({ min: 15 })
    .withMessage('Description must be at least 15 characters'),
  body('price')
    .isFloat({ min: 1 })
    .withMessage('Price must be a positive number'),
  body('location')
    .trim()
    .notEmpty()
    .withMessage('Location is required'),
  body('propertyType')
    .isIn([
      'Villa',
      'Penthouse',
      'Townhouse',
      'Estate',
      'Apartment',
      'Office Tower',
      'Flagship Retail',
      'Mixed-Use',
      'Hospitality',
      'Commercial',
    ])
    .withMessage('Invalid propertyType'),
  body('listingType')
    .isIn(['Buy', 'Rent', 'Commercial'])
    .withMessage('listingType must be Buy, Rent, or Commercial'),
  body('bedrooms')
    .isInt({ min: 0 })
    .withMessage('Bedrooms must be a non-negative integer'),
  body('bathrooms')
    .isFloat({ min: 0 })
    .withMessage('Bathrooms must be a non-negative number'),
  body('area')
    .isFloat({ min: 100 })
    .withMessage('Area must be at least 100 sq ft'),
  handleValidationErrors,
];

export const updatePropertyValidation = [
  body('title')
    .optional()
    .trim()
    .isLength({ min: 4, max: 140 })
    .withMessage('Title must be between 4 and 140 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ min: 15 })
    .withMessage('Description must be at least 15 characters'),
  body('price')
    .optional()
    .isFloat({ min: 1 })
    .withMessage('Price must be a positive number'),
  body('area')
    .optional()
    .isFloat({ min: 100 })
    .withMessage('Area must be at least 100 sq ft'),
  body('listingType')
    .optional()
    .isIn(['Buy', 'Rent', 'Commercial'])
    .withMessage('listingType must be Buy, Rent, or Commercial'),
  body('status')
    .optional()
    .isIn(['Pending', 'Approved', 'Archived', 'Rejected'])
    .withMessage('Invalid property status'),
  handleValidationErrors,
];

export const createInquiryValidation = [
  body('property')
    .isMongoId()
    .withMessage('Valid property ID is required'),
  body('message')
    .trim()
    .isLength({ min: 10 })
    .withMessage('Inquiry message must be at least 10 characters'),
  body('contactDetails.name')
    .trim()
    .isLength({ min: 2 })
    .withMessage('Contact name is required'),
  body('contactDetails.email')
    .trim()
    .isEmail()
    .withMessage('Valid contact email is required'),
  body('contactDetails.phone')
    .trim()
    .isLength({ min: 7 })
    .withMessage('Valid contact phone is required'),
  handleValidationErrors,
];

export const updateInquiryStatusValidation = [
  body('status')
    .isIn(['Pending', 'Scheduled', 'Responded', 'Closed'])
    .withMessage('Status must be Pending, Scheduled, Responded, or Closed'),
  handleValidationErrors,
];

export const updateUserStatusValidation = [
  body('isActive')
    .isBoolean()
    .withMessage('isActive must be a boolean')
    .toBoolean(),
  handleValidationErrors,
];

export const contactMessageValidation = [
  body('name').trim().isLength({ min: 2, max: 80 }).withMessage('Name must be between 2 and 80 characters'),
  body('email').trim().isEmail().withMessage('Please provide a valid email address').normalizeEmail(),
  body('department').isIn(['Private Acquisitions', 'Executive Leasing', 'Commercial Advisory', 'Seller Representation'])
    .withMessage('Please select a valid advisory department'),
  body('message').trim().isLength({ min: 12, max: 5000 }).withMessage('Message must be between 12 and 5000 characters'),
  handleValidationErrors,
];

export const newsletterValidation = [
  body('email').trim().isEmail().withMessage('Please provide a valid email address').normalizeEmail(),
  handleValidationErrors,
];

export const idParamValidation = (paramName = 'id') => [
  param(paramName).isMongoId().withMessage(`Invalid ${paramName} format`),
  handleValidationErrors,
];
