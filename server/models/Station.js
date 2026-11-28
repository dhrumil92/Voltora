const mongoose = require('mongoose');

// Schema for an EV charging station
const stationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    address: {
      type: String,
      required: true
    },
    city: {
      type: String,
      required: true,
      trim: true
    },
    latitude: {
      type: Number,
      required: true
    },
    longitude: {
      type: Number,
      required: true
    },
    chargerType: {
      type: String,
      required: true
    },
    powerKW: {
      type: Number,
      required: true,
      min: 0
    },
    pricePerUnit: {
      type: Number,
      required: true,
      min: 0
    },
    totalSlots: {
      type: Number,
      required: true,
      min: 1
    }
  },
  {
    timestamps: true
  }
);

const Station = mongoose.model('Station', stationSchema);

module.exports = Station;
