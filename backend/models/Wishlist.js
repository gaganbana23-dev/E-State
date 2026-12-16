import mongoose from 'mongoose';

const wishlistSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  properties: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Property' }],
}, { timestamps: true });

export const Wishlist = mongoose.models.Wishlist || mongoose.model('Wishlist', wishlistSchema);

async function ensureWishlist(userId) {
  return Wishlist.findOneAndUpdate(
    { user: userId },
    { $setOnInsert: { properties: [] } },
    { upsert: true, new: true }
  );
}

export async function getWishlist(userId) {
  const wishlist = await ensureWishlist(userId);
  await wishlist.populate({
    path: 'properties',
    match: { status: 'Approved' },
    populate: { path: 'owner' },
  });
  const { mapProperty } = await import('./Property.js');
  return {
    _id: String(wishlist._id),
    id: String(wishlist._id),
    user: String(wishlist.user),
    properties: (wishlist.properties || []).map(mapProperty),
  };
}

export async function addWishlistProperty(userId, propertyId) {
  await Wishlist.findOneAndUpdate(
    { user: userId },
    { $addToSet: { properties: propertyId } },
    { upsert: true, new: true }
  );
  return getWishlist(userId);
}

export async function removeWishlistProperty(userId, propertyId) {
  await Wishlist.findOneAndUpdate({ user: userId }, { $pull: { properties: propertyId } }, { new: true });
  return getWishlist(userId);
}
