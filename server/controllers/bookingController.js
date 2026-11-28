const mongoose = require('mongoose');
const Booking = require('../models/Booking');
const Station = require('../models/Station');

// POST /api/bookings
const createBooking = async (req, res, next) => {
  try {
    const { stationId, date, timeSlot } = req.body || {};

    if (!stationId || !date || !timeSlot) {
      return res.status(400).json({
        success: false,
        message: 'Station ID, date and time slot are required'
      });
    }

    if (!mongoose.isValidObjectId(stationId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid station ID'
      });
    }

    const station = await Station.findById(stationId);
    if (!station) {
      return res.status(404).json({
        success: false,
        message: 'Station not found'
      });
    }

    const bookedCount = await Booking.countDocuments({
      stationId: String(station._id),
      date: String(date).trim(),
      timeSlot: String(timeSlot).trim(),
      status: 'booked'
    });

    if (bookedCount >= station.totalSlots) {
      return res.status(400).json({
        success: false,
        message: 'No slots available for this date and time slot'
      });
    }

    const booking = await Booking.create({
      userId: String(req.user.userId),
      userName: req.user.name,
      stationId: String(station._id),
      stationName: station.name,
      date: String(date).trim(),
      timeSlot: String(timeSlot).trim(),
      status: 'booked'
    });

    res.status(201).json({
      success: true,
      message: 'Slot booked successfully',
      data: booking
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/bookings/my
const getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({
      userId: String(req.user.userId)
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/bookings/:id/cancel
const cancelBooking = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid booking ID'
      });
    }

    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    if (booking.userId !== String(req.user.userId)) {
      return res.status(403).json({
        success: false,
        message: 'You can only cancel your own bookings'
      });
    }

    if (booking.status !== 'booked') {
      return res.status(400).json({
        success: false,
        message: 'Only active bookings can be cancelled'
      });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.status(200).json({
      success: true,
      message: 'Booking cancelled successfully',
      data: booking
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/bookings?status= (Admin)
const getAllBookings = async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = {};

    if (status) {
      filter.status = status.trim();
    }

    const bookings = await Booking.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/bookings/:id/status (Admin)
const updateBookingStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body || {};

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid booking ID'
      });
    }

    const allowedStatuses = ['booked', 'cancelled', 'completed'];
    if (!status || !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be booked, cancelled or completed'
      });
    }

    const booking = await Booking.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Booking status updated successfully',
      data: booking
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/bookings/:id (Admin)
const deleteBooking = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid booking ID'
      });
    }

    const booking = await Booking.findByIdAndDelete(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Booking deleted successfully',
      data: booking
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  cancelBooking,
  getAllBookings,
  updateBookingStatus,
  deleteBooking
};
