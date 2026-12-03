const { Router } = require('express');
const {
  createBooking,
  getMyBookings,
  getOwnerBookings,
  cancelBooking,
  updateBookingStatus,
} = require('../controllers/bookingController');
const { protect, authorize } = require('../middleware/auth');

const router = Router();

router.use(protect);
router.post('/', createBooking);
router.get('/', getMyBookings);
router.get('/owner/my-bookings', authorize('FACILITY_OWNER', 'ADMIN'), getOwnerBookings);
router.put('/:id/cancel', cancelBooking);
router.put('/:id/status', authorize('FACILITY_OWNER', 'ADMIN'), updateBookingStatus);

module.exports = router;
