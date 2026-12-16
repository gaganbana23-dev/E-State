import {
  createProperty as insertProperty,
  deleteProperty as removeProperty,
  findPropertyById,
  listProperties,
  updateProperty as savePropertyUpdates,
  publicPropertySummary,
  listPopularLocations,
} from '../models/Property.js';
import ApiError from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { deleteUploadedFile, uploadedFileUrl } from '../utils/uploadedFiles.js';

function parseAmenities(raw) {
  if (Array.isArray(raw)) return raw.map(String);
  if (typeof raw === 'string' && raw.trim()) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.map(String);
    } catch {
      return raw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }
  return [];
}

function normalizeBodyImages(rawImages) {
  if (!Array.isArray(rawImages)) return [];
  return rawImages
    .map((img) => {
      if (typeof img === 'string' && img.trim()) {
        return { url: img.trim(), publicId: '' };
      }
      if (img && typeof img === 'object' && img.url) {
        return { url: String(img.url), publicId: img.publicId || '' };
      }
      return null;
    })
    .filter(Boolean);
}

/**
 * @desc    List properties with filtering, sorting, and pagination
 * @route   GET /api/properties
 * @access  Public
 */
export const getProperties = asyncHandler(async (req, res) => {
  const { owner = '', status = '' } = req.query;
  const ownerId = owner === 'me' && req.user ? req.user._id : undefined;
  const adminView = req.user?.role === 'admin' && Boolean(status) && !ownerId;
  const { items, total, page, limit } = await listProperties({
    ...req.query,
    owner: ownerId,
    admin: adminView,
  });

  res.status(200).json({
    success: true,
    count: items.length,
    total,
    page,
    totalPages: Math.max(1, Math.ceil(total / limit)),
    data: items,
  });
});

export const getPropertySummary = asyncHandler(async (req, res) => {
  const summary = await publicPropertySummary();
  res.status(200).json({ success: true, data: summary });
});

export const getPopularLocations = asyncHandler(async (req, res) => {
  const locations = await listPopularLocations(req.query.limit);
  res.status(200).json({ success: true, count: locations.length, data: locations });
});

/**
 * @desc    Get single property by ID
 * @route   GET /api/properties/:id
 * @access  Public
 */
export const getPropertyById = asyncHandler(async (req, res) => {
  const property = await findPropertyById(req.params.id);

  if (!property) {
    throw new ApiError(404, 'Property not found.');
  }

  const isOwner = req.user?._id.toString() === property.owner._id.toString();
  const isAdmin = req.user?.role === 'admin';
  if (property.status !== 'Approved' && !isOwner && !isAdmin) {
    throw new ApiError(404, 'Property not found.');
  }

  res.status(200).json({
    success: true,
    data: property,
  });
});

/**
 * @desc    Create a new property listing
 * @route   POST /api/properties
 * @access  Private (owner, admin)
 */
export const createProperty = asyncHandler(async (req, res) => {
  const {
    title, description, price, location, neighborhood, propertyType, listingType,
    bedrooms, bathrooms, area, amenities, images: bodyImages, status,
  } = req.body;

  let uploadedImages = [];
  if (req.files && req.files.length > 0) {
    uploadedImages = req.files.map((file) => ({ url: uploadedFileUrl(file), publicId: '' }));
  } else if (bodyImages) {
    uploadedImages = normalizeBodyImages(bodyImages);
  }

  const initialStatus =
    req.user.role === 'admin' && status ? status : 'Approved';

  const property = await insertProperty({
    title,
    description,
    price: Number(price),
    location,
    neighborhood: neighborhood || '',
    propertyType,
    listingType,
    bedrooms: Number(bedrooms),
    bathrooms: Number(bathrooms),
    area: Number(area),
    amenities: parseAmenities(amenities),
    images: uploadedImages,
    owner: req.user._id,
    status: initialStatus,
  });

  res.status(201).json({
    success: true,
    message: 'Property created successfully.',
    data: property,
  });
});

/**
 * @desc    Update property listing
 * @route   PUT /api/properties/:id
 * @access  Private (owner of property or admin)
 */
export const updateProperty = asyncHandler(async (req, res) => {
  const property = await findPropertyById(req.params.id);
  if (!property) {
    throw new ApiError(404, 'Property not found.');
  }

  const isOwner = property.owner._id.toString() === req.user._id.toString();
  const isAdmin = req.user.role === 'admin';

  if (!isOwner && !isAdmin) {
    throw new ApiError(403, 'You are not authorized to update this property.');
  }

  const updatableFields = [
    'title',
    'description',
    'price',
    'location',
    'neighborhood',
    'propertyType',
    'listingType',
    'bedrooms',
    'bathrooms',
    'area',
  ];

  const updates = {};
  updatableFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  });

  if (req.body.amenities !== undefined) {
    updates.amenities = parseAmenities(req.body.amenities);
  }

  if (req.body.status !== undefined) {
    if (isAdmin) {
      updates.status = req.body.status;
    } else if (['Archived', 'Pending'].includes(req.body.status)) {
      updates.status = req.body.status;
    } else {
      throw new ApiError(403, 'Only administrators can approve or reject listings.');
    }
  }

  if (req.files && req.files.length > 0) {
    const newUploads = req.files.map((file) => ({ url: uploadedFileUrl(file), publicId: '' }));
    updates.images = [...property.images, ...newUploads];
  } else if (req.body.images !== undefined) {
    updates.images = normalizeBodyImages(req.body.images);
  }

  const updatedProperty = await savePropertyUpdates(req.params.id, updates);

  res.status(200).json({
    success: true,
    message: 'Property updated successfully.',
    data: updatedProperty,
  });
});

/**
 * @desc    Delete property listing
 * @route   DELETE /api/properties/:id
 * @access  Private (owner of property or admin)
 */
export const deleteProperty = asyncHandler(async (req, res) => {
  const property = await findPropertyById(req.params.id);
  if (!property) {
    throw new ApiError(404, 'Property not found.');
  }

  const isOwner = property.owner._id.toString() === req.user._id.toString();
  const isAdmin = req.user.role === 'admin';

  if (!isOwner && !isAdmin) {
    throw new ApiError(403, 'You are not authorized to delete this property.');
  }

  await Promise.all((property.images || []).map((image) => deleteUploadedFile(image.url)));

  await removeProperty(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Property deleted successfully.',
  });
});
