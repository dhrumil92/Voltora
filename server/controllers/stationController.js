const Station = require('../models/Station');

// GET /api/stations (basic list for Phase 1; search/filter/sort/pagination added in Phase 2)
const getStations = async (req, res, next) => {
  try {
    const stations = await Station.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: stations.length,
      data: stations
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStations };
