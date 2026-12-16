import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  property: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  message: { type: String, required: true, minlength: 10 },
  contactDetails: { type: mongoose.Schema.Types.Mixed, default: {} },
  status: { type: String, enum: ['Pending', 'Scheduled', 'Responded', 'Closed'], default: 'Pending' },
}, { timestamps: true });

export const Inquiry = mongoose.models.Inquiry || mongoose.model('Inquiry', inquirySchema);

export function mapInquiry(doc) {
  if (!doc) return null;
  const value = doc.toObject ? doc.toObject() : doc;
  const user = value.user && typeof value.user === 'object'
    ? { _id: String(value.user._id), name: value.user.name, email: value.user.email, phone: value.user.phone }
    : { _id: String(value.user) };
  const owner = value.owner && typeof value.owner === 'object'
    ? { _id: String(value.owner._id), name: value.owner.name, email: value.owner.email, phone: value.owner.phone }
    : { _id: String(value.owner) };
  const property = value.property && typeof value.property === 'object'
    ? { _id: String(value.property._id), title: value.property.title, location: value.property.location, price: value.property.price, listingType: value.property.listingType, images: value.property.images || [] }
    : { _id: String(value.property) };
  return {
    _id: String(value._id),
    id: String(value._id),
    user,
    property,
    owner,
    message: value.message,
    contactDetails: value.contactDetails || {},
    status: value.status,
    createdAt: value.createdAt,
    updatedAt: value.updatedAt,
  };
}

export async function createInquiry({ user, property, owner, message, contactDetails }) {
  const inquiry = await Inquiry.create({ user, property, owner, message: message.trim(), contactDetails });
  return findInquiryById(inquiry._id);
}

export async function findInquiryById(id) {
  if (!mongoose.isValidObjectId(id)) return null;
  const inquiry = await Inquiry.findById(id).populate('user owner property');
  return mapInquiry(inquiry);
}

export async function listInquiries({ role, userId } = {}) {
  const filter = role === 'admin' ? {} : role === 'owner' ? { owner: userId } : { user: userId };
  const inquiries = await Inquiry.find(filter).populate('user owner property').sort({ createdAt: -1 });
  return inquiries.map(mapInquiry);
}

export async function updateInquiryStatus(id, status) {
  if (!mongoose.isValidObjectId(id)) return null;
  const inquiry = await Inquiry.findByIdAndUpdate(id, { status }, { new: true, runValidators: true }).populate('user owner property');
  return mapInquiry(inquiry);
}

export function countInquiries() {
  return Inquiry.countDocuments();
}
