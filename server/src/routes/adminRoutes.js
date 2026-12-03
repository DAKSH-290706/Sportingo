const { Router } = require('express');
const {
  getDashboardStats,
  getUsers,
  updateUserRole,
  getAllOrders,
  getAllBookings,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

const router = Router();

router.use(protect);
router.use(authorize('ADMIN'));

router.get('/dashboard', getDashboardStats);
router.get('/users', getUsers);
router.put('/users/:id/role', updateUserRole);
router.get('/orders', getAllOrders);
router.get('/bookings', getAllBookings);

module.exports = router;
