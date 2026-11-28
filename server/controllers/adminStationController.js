const mongoose = require('mongoose');
const Station = require('../models/Station');

// Helper to validate and extract station fields from request body
const parseStationBody = (body = {}) => {
  const {
    name,
    address,
    city,
    latitude,
    longitude,
    chargerType,
    powerKW,
    pricePerUnit,
    totalSlots
  } = body;

  if (!name || !address || !city || !chargerType) {
    return { error: 'Name, address, city and charger type are required' };
  }

  const numLat = Number(latitude);
  const numLng = Number(longitude);
  const numPower = Number(powerKW);
  const numPrice = Number(pricePerUnit);
  const numSlots = Number(totalSlots);

  if (
    latitude === undefined || latitude === '' || !Number.isFinite(numLat) ||
    longitude === undefined || longitude === '' || !Number.isFinite(numLng) ||
    powerKW === undefined || powerKW === '' || !Number.isFinite(numPower) || numPower < 0 ||
    pricePerUnit === undefined || pricePerUnit === '' || !Number.isFinite(numPrice) || numPrice < 0 ||
    totalSlots === undefined || totalSlots === '' || !Number.isFinite(numSlots) || numSlots < 1
  ) {
    return { error: 'Valid latitude, longitude, power, price and total slots (>= 1) are required' };
  }

  return {
    data: {
      name: String(name).trim(),
      address: String(address).trim(),
      city: String(city).trim(),
      latitude: numLat,
      longitude: numLng,
      chargerType: String(chargerType).trim(),
      powerKW: numPower,
      pricePerUnit: numPrice,
      totalSlots: numSlots
    }
  };
};

// POST /api/stations
const createStation = async (req, res, next) => {
  try {
    const parsed = parseStationBody(req.body);
    if (parsed.error) {
      return res.status(400).json({
        success: false,
        message: parsed.error
      });
    }

    const station = await Station.create(parsed.data);

    res.status(201).json({
      success: true,
      message: 'Station created successfully',
      data: station
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/stations/:id
const updateStation = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid station ID'
      });
    }

    const parsed = parseStationBody(req.body);
    if (parsed.error) {
      return res.status(400).json({
        success: false,
        message: parsed.error
      });
    }

    const station = await Station.findByIdAndUpdate(id, parsed.data, {
      new: true,
      runValidators: true
    });

    if (!station) {
      return res.status(404).json({
        success: false,
        message: 'Station not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Station updated successfully',
      data: station
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/stations/:id
const deleteStation = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid station ID'
      });
    }

    const station = await Station.findByIdAndDelete(id);

    if (!station) {
      return res.status(404).json({
        success: false,
        message: 'Station not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Station deleted successfully',
      data: station
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { createStation, updateStation, deleteStation };
