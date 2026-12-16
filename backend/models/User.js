import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, minlength: 2, maxlength: 80, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  phone: { type: String, default: '' },
  role: { type: String, enum: ['user', 'owner', 'admin'], default: 'user' },
  profileImage: { type: String, default: '' },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export const User = mongoose.models.User || mongoose.model('User', userSchema);

export function mapUser(doc, includePassword = false) {
  if (!doc) return null;
  const value = doc.toObject ? doc.toObject() : doc;
  return {
    _id: String(value._id),
    id: String(value._id),
    name: value.name,
    email: value.email,
    phone: value.phone,
    role: value.role,
    profileImage: value.profileImage,
    isActive: value.isActive,
    createdAt: value.createdAt,
    ...(includePassword ? { passwordHash: value.passwordHash } : {}),
  };
}

export async function createUser({ name, email, password, phone = '', role = 'user', profileImage = '' }) {
  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ name: name.trim(), email: email.trim().toLowerCase(), passwordHash, phone, role, profileImage });
  return mapUser(user);
}

export async function findUserByEmail(email) {
  return mapUser(await User.findOne({ email: email.trim().toLowerCase() }), true);
}

export async function findUserById(id) {
  if (!mongoose.isValidObjectId(id)) return null;
  return mapUser(await User.findById(id));
}

export async function countUsers(role) {
  return role ? User.countDocuments({ role }) : User.countDocuments();
}

export async function listUsers({ role, search } = {}) {
  const filter = {};
  if (role && role !== 'all') filter.role = role;
  if (search?.trim()) {
    const keyword = search.trim();
    filter.$or = [
      { name: { $regex: keyword, $options: 'i' } },
      { email: { $regex: keyword, $options: 'i' } },
    ];
  }
  return (await User.find(filter).sort({ createdAt: -1 })).map(mapUser);
}

export async function updateUserActive(id, isActive) {
  if (!mongoose.isValidObjectId(id)) return null;
  return mapUser(await User.findByIdAndUpdate(id, { isActive: Boolean(isActive) }, { new: true, runValidators: true }));
}

export function verifyPassword(password, passwordHash) {
  return bcrypt.compare(password, passwordHash);
}
