import { API_BASE_URL } from '../services/api';

const apiOrigin = new URL(API_BASE_URL, 'http://localhost').origin;

export function mediaUrl(path) {
  if (!path) return '';
  if (path.startsWith('/images/')) {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost';
    return new URL(path, origin).href;
  }
  try {
    return new URL(path, apiOrigin).href;
  } catch {
    return path;
  }
}

function relativeDate(value) {
  if (!value) return '';
  const timestamp = new Date(value).getTime();
  if (!Number.isFinite(timestamp)) return '';
  const days = Math.max(0, Math.floor((Date.now() - timestamp) / 86400000));
  if (days === 0) return 'Today';
  if (days === 1) return '1 day ago';
  if (days < 7) return `${days} days ago`;
  const weeks = Math.floor(days / 7);
  return weeks === 1 ? '1 week ago' : `${weeks} weeks ago`;
}

export function mapUser(user) {
  if (!user) return null;
  const id = user.id || user._id;
  return {
    ...user,
    id,
    _id: id,
    status: user.isActive === false ? 'Suspended' : 'Active',
    joined: user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '',
    profileImage: mediaUrl(user.profileImage),
  };
}

export function mapProperty(property) {
  if (!property) return null;
  const id = property.id || property._id;
  const images = (property.images || []).map((image) => {
    const source = typeof image === 'string' ? image : image.url;
    return mediaUrl(source);
  }).filter(Boolean);
  const owner = mapUser(property.owner) || {};
  return {
    ...property,
    id,
    _id: id,
    ownerId: owner.id || property.ownerId || '',
    owner,
    agent: owner.name || '',
    image: images[0] || '',
    gallery: images,
    bedrooms: Number(property.bedrooms ?? property.bhk ?? 0),
    bathrooms: Number(property.bathrooms ?? property.baths ?? 0),
    bhk: Number(property.bedrooms ?? property.bhk ?? 0),
    baths: Number(property.bathrooms ?? property.baths ?? 0),
    neighborhood: property.neighborhood || property.location || '',
    badge: property.status === 'Pending' ? 'Pending Review' : property.propertyType,
    listedAgo: relativeDate(property.createdAt),
    createdOrder: new Date(property.createdAt || 0).getTime() || 0,
    yearBuilt: property.yearBuilt || null,
    parking: property.parking || '',
    furnishing: property.furnishing || '',
    amenities: Array.isArray(property.amenities) ? property.amenities : [],
    coordinates: null,
    nearby: [],
  };
}

export function mapInquiry(inquiry) {
  if (!inquiry) return null;
  const id = inquiry.id || inquiry._id;
  const contact = inquiry.contactDetails || {};
  return {
    ...inquiry,
    id,
    _id: id,
    propertyId: inquiry.property?.id || inquiry.property?._id,
    propertyTitle: inquiry.property?.title || '',
    name: contact.name || inquiry.user?.name || '',
    email: contact.email || inquiry.user?.email || '',
    phone: contact.phone || inquiry.user?.phone || '',
    visitDate: contact.preferredDate || 'Flexible',
    createdAt: inquiry.createdAt ? new Date(inquiry.createdAt).toLocaleDateString() : '',
  };
}
