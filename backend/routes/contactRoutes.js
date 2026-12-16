import express from 'express';
import { submitContactMessage, subscribeToNewsletter } from '../controllers/contactController.js';
import { contactMessageValidation, newsletterValidation } from '../middleware/validateMiddleware.js';

const router = express.Router();

router.post('/', contactMessageValidation, submitContactMessage);
router.post('/newsletter', newsletterValidation, subscribeToNewsletter);

export default router;
