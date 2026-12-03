const mongoose = require('mongoose');

const SportsFacilitySchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    sportTypes: [{ type: String, required: true }],
    address: { type: String, required: true },
    city: { type: String, required: true, index: true },
    state: { type: String, required: true },
    latitude: { type: Number, default: 12.9716 },
    longitude: { type: Number, default: 77.5946 },
    images: [{ type: String }],
    amenities: [{ type: String }],
    pricePerHour: { type: Number, required: true },
    openingTime: { type: String, default: '06:00' },
    closingTime: { type: String, default: '23:00' },
    approvalStatus: {
      type: String,
      enum: ['PENDING', 'APPROVED', 'REJECTED', 'SUSPENDED'],
      default: 'APPROVED',
    },
    rating: { type: Number, default: 4.8 },
    reviewCount: { type: Number, default: 24 },
    rules: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('SportsFacility', SportsFacilitySchema);
