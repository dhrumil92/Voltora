const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware/authMiddleware');
const requireAdmin = require('../middleware/adminMiddleware');
const {
  createBooking,
  getMyBookings,
  cancelBooking,
  getAllBookings,
  updateBookingStatus,
  deleteBooking
} = require('../controllers/bookingController');

router.post('/', authenticateToken, createBooking);
router.get('/my', authenticateToken, getMyBookings);
router.patch('/:id/cancel', authenticateToken, cancelBooking);

router.get('/', authenticateToken, requireAdmin, getAllBookings);
router.patch('/:id/status', authenticateToken, requireAdmin, updateBookingStatus);
router.delete('/:id', authenticateToken, requireAdmin, deleteBooking);

module.exports = router;
