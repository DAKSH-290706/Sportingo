const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Booking = require('../models/Booking');
const SportsFacility = require('../models/SportsFacility');

const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalFacilities = await SportsFacility.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalBookings = await Booking.countDocuments();

    const orders = await Order.find({ orderStatus: { $ne: 'Cancelled' } });
    const totalOrderRevenue = orders.reduce((acc, order) => acc + order.totalAmount, 0);

    const bookings = await Booking.find({ bookingStatus: { $ne: 'Cancelled' } });
    const totalBookingRevenue = bookings.reduce((acc, booking) => acc + booking.totalAmount, 0);

    const pendingOrders = await Order.countDocuments({ orderStatus: 'Order Placed' });
    const pendingFacilities = await SportsFacility.countDocuments({ approvalStatus: 'PENDING' });
    const lowStockProducts = await Product.countDocuments({ stock: { $lte: 5 } });

    const recentOrders = await Order.find().sort({ createdAt: -1 }).limit(5).populate('user', 'name email');
    const recentBookings = await Booking.find().sort({ createdAt: -1 }).limit(5).populate('user', 'name email');

    res.json({
      stats: {
        totalUsers,
        totalProducts,
        totalFacilities,
        totalOrders,
        totalBookings,
        totalRevenue: totalOrderRevenue + totalBookingRevenue,
        orderRevenue: totalOrderRevenue,
        bookingRevenue: totalBookingRevenue,
        pendingOrders,
        pendingFacilities,
        lowStockProducts,
      },
      recentOrders,
      recentBookings,
    });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching admin dashboard statistics' });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-passwordHash').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching users' });
  }
};

const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select('-passwordHash');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error updating user role' });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('user', 'name email phone').sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching orders' });
  }
};

const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email phone')
      .populate('facility', 'name city')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching bookings' });
  }
};

module.exports = {
  getDashboardStats,
  getUsers,
  updateUserRole,
  getAllOrders,
  getAllBookings,
};
