import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  department: { type: String, required: true },
  message: { type: String, required: true, minlength: 12 },
}, { timestamps: { createdAt: true, updatedAt: false } });

const subscriptionSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
}, { timestamps: { createdAt: true, updatedAt: false } });

export const ContactMessage = mongoose.models.ContactMessage || mongoose.model('ContactMessage', contactSchema);
export const NewsletterSubscription = mongoose.models.NewsletterSubscription || mongoose.model('NewsletterSubscription', subscriptionSchema);

export async function createContactMessage({ name, email, department, message }) {
  const doc = await ContactMessage.create({ name: name.trim(), email: email.trim().toLowerCase(), department, message: message.trim() });
  return { id: String(doc._id), name: doc.name, email: doc.email, department: doc.department, message: doc.message, createdAt: doc.createdAt };
}

export async function createNewsletterSubscription(email) {
  const normalizedEmail = email.trim().toLowerCase();
  try {
    await NewsletterSubscription.create({ email: normalizedEmail });
    return { email: normalizedEmail, subscribed: true };
  } catch (error) {
    if (error.code === 11000) return { email: normalizedEmail, subscribed: false };
    throw error;
  }
}
