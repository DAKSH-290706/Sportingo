const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    facility: { type: mongoose.Schema.Types.ObjectId, ref: 'SportsFacility', required: true },
    facilityName: { type: String, required: true },
    sportType: { type: String, required: true },
    bookingDate: { type: String, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    durationHours: { type: Number, required: true, default: 1 },
    totalAmount: { type: Number, required: true },
    customerName: { type: String, required: true },
    customerPhone: { type: String, required: true },
    paymentMethod: {
      type: String,
      enum: ['Cash', 'Mock Online Payment'],
      default: 'Mock Online Payment',
    },
    paymentStatus: {
      type: String,
      enum: ['Pending', 'Paid', 'Refunded'],
      default: 'Paid',
    },
    bookingStatus: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled', 'Rejected'],
      default: 'Confirmed',
    },
    qrCodeRef: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', BookingSchema);
