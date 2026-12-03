const Booking = require('../models/Booking');
const SportsFacility = require('../models/SportsFacility');

const createBooking = async (req, res) => {
  try {
    const { facilityId, bookingDate, startTime, endTime, durationHours, sportType, customerName, customerPhone, paymentMethod } = req.body;

    const facility = await SportsFacility.findById(facilityId);
    if (!facility) return res.status(404).json({ message: 'Sports facility not found' });

    const existingConflict = await Booking.findOne({
      facility: facilityId,
      bookingDate,
      bookingStatus: { $in: ['Confirmed', 'Pending'] },
      $or: [
        { startTime: { $lt: endTime, $gte: startTime } },
        { endTime: { $gt: startTime, $lte: endTime } },
      ],
    });

    if (existingConflict) {
      return res.status(400).json({ message: 'The selected time slot is already booked. Please choose another time.' });
    }

    const duration = durationHours || 1;
    const totalAmount = facility.pricePerHour * duration;
    const qrCodeRef = `SPTG-${Date.now().toString().slice(-6)}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

    const booking = await Booking.create({
      user: req.user._id,
      facility: facilityId,
      facilityName: facility.name,
      sportType: sportType || facility.sportTypes[0],
      bookingDate,
      startTime,
      endTime,
      durationHours: duration,
      totalAmount,
      customerName: customerName || req.user.name,
      customerPhone: customerPhone || req.user.phone || '9876543210',
      paymentMethod: paymentMethod || 'Mock Online Payment',
      paymentStatus: paymentMethod === 'Cash' ? 'Pending' : 'Paid',
      bookingStatus: 'Confirmed',
      qrCodeRef,
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error creating booking' });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('facility', 'name address city images rating pricePerHour')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching customer bookings' });
  }
};

const getOwnerBookings = async (req, res) => {
  try {
    const facilities = await SportsFacility.find({ owner: req.user._id });
    const facilityIds = facilities.map((f) => f._id);

    const bookings = await Booking.find({ facility: { $in: facilityIds } })
      .populate('facility', 'name address city')
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching owner bookings' });
  }
};

const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Not authorized to cancel this booking' });
    }

    booking.bookingStatus = 'Cancelled';
    await booking.save();
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error cancelling booking' });
  }
};

const updateBookingStatus = async (req, res) => {
  try {
    const { bookingStatus } = req.body;
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    booking.bookingStatus = bookingStatus;
    await booking.save();
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error updating booking status' });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getOwnerBookings,
  cancelBooking,
  updateBookingStatus,
};
