const express = require('express');
const router = express.Router();
const {
  createStation,
  updateStation,
  deleteStation
} = require('../controllers/adminStationController');

// Protected with requireAdmin in Phase 2
router.post('/', createStation);
router.put('/:id', updateStation);
router.delete('/:id', deleteStation);

module.exports = router;
