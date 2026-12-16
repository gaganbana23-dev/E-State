import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema({
  title: { type: String, required: true, minlength: 4, maxlength: 140 },
  description: { type: String, required: true, minlength: 15 },
  price: { type: Number, required: true, min: 0 },
  location: { type: String, required: true, trim: true },
  neighborhood: { type: String, default: '' },
  propertyType: { type: String, enum: ['Villa', 'Penthouse', 'Townhouse', 'Estate', 'Apartment', 'Office Tower', 'Flagship Retail', 'Mixed-Use', 'Hospitality', 'Commercial'], required: true },
  listingType: { type: String, enum: ['Buy', 'Rent', 'Commercial'], required: true },
  bedrooms: { type: Number, default: 0, min: 0 },
  bathrooms: { type: Number, default: 0, min: 0 },
  area: { type: Number, required: true, min: 100 },
  amenities: [{ type: String }],
  images: [{ url: { type: String }, publicId: { type: String, default: '' } }],
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['Pending', 'Approved', 'Archived', 'Rejected'], default: 'Pending' },
}, { timestamps: true });

export const Property = mongoose.models.Property || mongoose.model('Property', propertySchema);

export function mapProperty(doc) {
  if (!doc) return null;
  const value = doc.toObject ? doc.toObject() : doc;
  const owner = value.owner && typeof value.owner === 'object'
    ? { _id: String(value.owner._id), id: String(value.owner._id), name: value.owner.name, email: value.owner.email, phone: value.owner.phone, role: value.owner.role, profileImage: value.owner.profileImage }
    : { _id: String(value.owner), id: String(value.owner) };
  return {
    _id: String(value._id),
    id: String(value._id),
    title: value.title,
    description: value.description,
    price: value.price,
    location: value.location,
    neighborhood: value.neighborhood,
    propertyType: value.propertyType,
    listingType: value.listingType,
    bedrooms: value.bedrooms,
    bathrooms: value.bathrooms,
    area: value.area,
    amenities: value.amenities || [],
    images: value.images || [],
    owner,
    status: value.status,
    createdAt: value.createdAt,
    updatedAt: value.updatedAt,
  };
}

export async function findPropertyById(id) {
  if (!mongoose.isValidObjectId(id)) return null;
  return mapProperty(await Property.findById(id).populate('owner'));
}

export async function createProperty(data) {
  const property = await Property.create({
    ...data,
    amenities: data.amenities || [],
    images: data.images || [],
  });
  return findPropertyById(property._id);
}

export async function updateProperty(id, updates) {
  if (!mongoose.isValidObjectId(id)) return null;
  const property = await Property.findByIdAndUpdate(id, updates, { new: true, runValidators: true }).populate('owner');
  return mapProperty(property);
}

export async function deleteProperty(id) {
  if (!mongoose.isValidObjectId(id)) return false;
  return Boolean(await Property.findByIdAndDelete(id));
}

export async function listProperties(options = {}) {
  const { page = 1, limit = 6, sort = 'newest' } = options;
  const pageNum = Math.max(1, Number(page) || 1);
  const limitNum = Math.min(50, Math.max(1, Number(limit) || 6));
  const filter = {};

  if (options.owner) {
    filter.owner = options.owner;
    if (options.status && options.status !== 'all') filter.status = options.status;
  } else if (options.admin) {
    if (options.status && options.status !== 'all') filter.status = options.status;
  } else {
    filter.status = 'Approved';
  }

  const keyword = (options.location || options.search || '').trim();
  if (keyword) filter.$or = [
    { location: { $regex: keyword, $options: 'i' } },
    { neighborhood: { $regex: keyword, $options: 'i' } },
    { title: { $regex: keyword, $options: 'i' } },
  ];
  if (options.listingType && options.listingType.toLowerCase() !== 'all') filter.listingType = options.listingType;
  if (options.propertyType && options.propertyType.toLowerCase() !== 'all') filter.propertyType = options.propertyType;
  if (options.minPrice !== undefined && options.minPrice !== '') filter.price = { ...filter.price, $gte: Number(options.minPrice) };
  if (options.maxPrice !== undefined && options.maxPrice !== '') filter.price = { ...filter.price, $lte: Number(options.maxPrice) };
  if (options.bedrooms !== undefined && options.bedrooms !== '' && options.bedrooms !== 'All') filter.bedrooms = { $gte: Number(options.bedrooms) };
  if (options.minArea !== undefined && options.minArea !== '') filter.area = { $gte: Number(options.minArea) };

  const sortOption = sort === 'price_asc' || sort === 'price-asc' ? { price: 1 } : sort === 'price_desc' || sort === 'price-desc' ? { price: -1 } : { createdAt: -1 };
  const [documents, total] = await Promise.all([
    Property.find(filter).populate('owner').sort(sortOption).skip((pageNum - 1) * limitNum).limit(limitNum),
    Property.countDocuments(filter),
  ]);
  return { items: documents.map(mapProperty), total, page: pageNum, limit: limitNum };
}

export async function listAdminProperties({ status, listingType } = {}) {
  const filter = {};
  if (status && status.toLowerCase() !== 'all') filter.status = status;
  if (listingType && listingType.toLowerCase() !== 'all') filter.listingType = listingType;
  return (await Property.find(filter).populate('owner').sort({ createdAt: -1 })).map(mapProperty);
}

export async function countProperties(status) {
  return status ? Property.countDocuments({ status }) : Property.countDocuments();
}

export async function portfolioValue() {
  const result = await Property.aggregate([
    { $match: { listingType: { $ne: 'Rent' }, status: 'Approved' } },
    { $group: { _id: null, total: { $sum: '$price' } } },
  ]);
  return result[0]?.total || 0;
}

export async function publicPropertySummary() {
  const [approvedListings, values] = await Promise.all([
    Property.countDocuments({ status: 'Approved' }),
    Property.aggregate([
      { $match: { status: 'Approved' } },
      { $group: { _id: null, portfolioValue: { $sum: { $cond: [{ $ne: ['$listingType', 'Rent'] }, '$price', 0] } } } },
    ]),
  ]);
  return { approvedListings, portfolioValue: values[0]?.portfolioValue || 0 };
}

export async function listPopularLocations(limit = 8) {
  const safeLimit = Math.max(1, Math.min(20, Number(limit) || 8));
  const rows = await Property.aggregate([
    { $match: { status: 'Approved' } },
    { $group: { _id: '$location', listingsCount: { $sum: 1 } } },
    { $sort: { listingsCount: -1, _id: 1 } },
    { $limit: safeLimit },
  ]);
  return rows.map((row) => ({ location: row._id, listingsCount: row.listingsCount }));
}
