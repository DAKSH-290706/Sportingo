const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const path = require('path');

// ==========================================
// LOAD ENVIRONMENT VARIABLES
// ==========================================

dotenv.config();

// ==========================================
// IMPORT ROUTES
// ==========================================

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const wishlistRoutes = require('./routes/wishlistRoutes');
const orderRoutes = require('./routes/orderRoutes');
const facilityRoutes = require('./routes/facilityRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const adminRoutes = require('./routes/adminRoutes');

// ==========================================
// IMPORT DATABASE SEEDER
// ==========================================

// IMPORTANT:
// seedData.js exports the function directly using:
// module.exports = seedDatabase;

const seedDatabase = require('./utils/seedData');

// ==========================================
// INITIALIZE EXPRESS
// ==========================================

const app = express();
const PORT = process.env.PORT || 5000;

// ==========================================
// MIDDLEWARE
// ==========================================

app.use(cors());
app.use(express.json());

// ==========================================
// HEALTH CHECK
// ==========================================

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Sportingo Backend is running',
    database:
      mongoose.connection.readyState === 1
        ? 'Connected'
        : 'Disconnected',
  databaseName: mongoose.connection.name || null
  });
});

// ==========================================
// API ROUTES
// ==========================================

app.use('/api/auth', authRoutes);

app.use('/api/products', productRoutes);

app.use('/api/categories', productRoutes);

app.use('/api/cart', cartRoutes);

app.use('/api/wishlist', wishlistRoutes);

app.use('/api/orders', orderRoutes);

app.use('/api/facilities', facilityRoutes);

app.use('/api/bookings', bookingRoutes);

app.use('/api/admin', adminRoutes);

// ==========================================
// SERVE FRONTEND
// ==========================================

const websitePath = path.join(__dirname, '../../website');

app.use(express.static(websitePath));

// ==========================================
// HANDLE FRONTEND ROUTES
// ==========================================

app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({
      message: `API endpoint ${req.path} not found`
    });
  }

  res.sendFile(path.join(websitePath, 'index.html'));
});

// ==========================================
// CONNECT TO MONGODB ATLAS
// ==========================================

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
      throw new Error(
        'MONGODB_URI is missing in the .env file'
      );
    }

    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 10000
    });

    console.log('======================================');
    console.log('Connected to MongoDB Atlas!');
    console.log('Database:', mongoose.connection.name);
    console.log('======================================');

  } catch (error) {
    console.error('MongoDB Atlas connection failed!');
    console.error(error.message);

    throw error;
  }
};

// ==========================================
// RUN DATABASE SEEDER
// ==========================================

const runSeeder = async () => {
  try {
    console.log('Starting Sportingo database seeding...');

    await seedDatabase();

    console.log('Sportingo database seeding completed!');
  } catch (error) {
    console.error('Sportingo database seeding failed!');
    console.error(error.message);

    throw error;
  }
};

// ==========================================
// START SERVER
// ==========================================

const startServer = () => {
  app.listen(PORT, () => {
    console.log('======================================');
    console.log(`Sportingo Server: http://localhost:${PORT}`);
    console.log(`Frontend: http://localhost:${PORT}`);
    console.log(`API Health: http://localhost:${PORT}/api/health`);
    console.log('======================================');
  });
};

// ==========================================
// START APPLICATION
// ==========================================

const startApp = async () => {
  try {
    // Step 1: Connect to MongoDB Atlas
    await connectDB();

    // Step 2: Seed categories, products and demo data
    await runSeeder();

    // Step 3: Start Express server
    startServer();

  } catch (error) {
    console.error('Sportingo could not start.');
    process.exit(1);
  }
};

// ==========================================
// RUN APPLICATION
// ==========================================

startApp();