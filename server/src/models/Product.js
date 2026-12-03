const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    brand: { type: String, required: true, index: true },
    category: { type: String, required: true, index: true },
    sportType: { type: String, required: true, index: true },
    skillLevel: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Professional', 'All Levels'],
      default: 'All Levels',
    },
    productType: { type: String, default: 'Equipment' },
    price: { type: Number, required: true },
    originalPrice: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    stock: { type: Number, required: true, default: 10 },
    images: [{ type: String }],
    rating: { type: Number, default: 4.5 },
    reviewCount: { type: Number, default: 12 },
    specifications: { type: mongoose.Schema.Types.Mixed, default: {} },
    isTrending: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', ProductSchema);
