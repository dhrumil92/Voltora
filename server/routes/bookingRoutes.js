const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware/authMiddleware');
const {
  createBooking,
  getMyBookings,
  cancelBooking
} = require('../controllers/bookingController');

router.post('/', authenticateToken, createBooking);
router.get('/my', authenticateToken, getMyBookings);
router.patch('/:id/cancel', authenticateToken, cancelBooking);

module.exports = router;
