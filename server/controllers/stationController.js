const mongoose = require('mongoose');
const Station = require('../models/Station');

// GET /api/stations?search=&city=&chargerType=&sort=&page=&limit=
const getStations = async (req, res, next) => {
  try {
    const {
      search,
      city,
      chargerType,
      sort,
      page = 1,
      limit = 6
    } = req.query;

    const filter = {};

    if (search) {
      filter.name = { $regex: search.trim(), $options: 'i' };
    }

    if (city) {
      filter.city = city.trim();
    }

    if (chargerType) {
      filter.chargerType = chargerType.trim();
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'price') {
      sortOption = { pricePerUnit: 1 };
    } else if (sort === 'power') {
      sortOption = { powerKW: -1 };
    }

    const pageNumber = Math.max(1, Number(page) || 1);
    const pageSize = Math.min(100, Math.max(1, Number(limit) || 6));

    const stations = await Station.find(filter)
      .sort(sortOption)
      .skip((pageNumber - 1) * pageSize)
      .limit(pageSize);

    const total = await Station.countDocuments(filter);
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const cities = await Station.distinct('city');

    res.status(200).json({
      success: true,
      count: stations.length,
      total,
      page: pageNumber,
      totalPages,
      cities: cities.sort(),
      data: stations
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/stations/:id
const getStationById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid station ID'
      });
    }

    const station = await Station.findById(id);
    if (!station) {
      return res.status(404).json({
        success: false,
        message: 'Station not found'
      });
    }

    res.status(200).json({
      success: true,
      data: station
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStations, getStationById };
