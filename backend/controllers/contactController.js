import { createContactMessage, createNewsletterSubscription } from '../models/ContactMessage.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const submitContactMessage = asyncHandler(async (req, res) => {
  const message = await createContactMessage(req.body);
  res.status(201).json({ success: true, message: 'Your message has been recorded.', data: message });
});

export const subscribeToNewsletter = asyncHandler(async (req, res) => {
  const subscription = await createNewsletterSubscription(req.body.email);
  res.status(200).json({ success: true, message: 'Your subscription has been recorded.', data: subscription });
});
