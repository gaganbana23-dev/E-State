import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import { pathToFileURL } from 'url';
import { connectDB } from './config/db.js';
import { uploadDirectory } from './middleware/uploadMiddleware.js';
import authRoutes from './routes/authRoutes.js';
import propertyRoutes from './routes/propertyRoutes.js';
import wishlistRoutes from './routes/wishlistRoutes.js';
import inquiryRoutes from './routes/inquiryRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import { notFoundHandler, errorHandler } from './middleware/errorMiddleware.js';
import { countProperties } from './models/Property.js';
import { seedDatabase } from './utils/seed.js';

dotenv.config();

const app = express();
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

if (process.env.NODE_ENV === 'production') app.set('trust proxy', 1);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error('Origin is not allowed by CORS.'));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(uploadDirectory, { fallthrough: false }));

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    service: 'EstateHub API',
    status: 'healthy',
    timestamp: new Date().toISOString(),
  });
});

// REST API Routes
app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/inquiries', inquiryRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/contact', contactRoutes);

// Centralized 404 & Error Handling
app.use(notFoundHandler);
app.use(errorHandler);

export async function startServer() {
  const PORT = process.env.PORT || 5000;
  await connectDB();
  console.log('MongoDB database connected successfully.');
  if (process.env.NODE_ENV !== 'test' && await countProperties() === 0) {
    await seedDatabase({ closeConnection: false });
    console.log('Demo properties seeded successfully.');
  }

  return app.listen(PORT, () => {
    console.log(`EstateHub API server running on port ${PORT}`);
  });
}

// Start server when executed directly via `node server.js`
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  startServer().catch((err) => {
    console.error(`Failed to start EstateHub server: ${err.message}`);
    process.exit(1);
  });
}

export default app;
