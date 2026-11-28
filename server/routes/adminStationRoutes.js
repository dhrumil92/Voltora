const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware/authMiddleware');
const requireAdmin = require('../middleware/adminMiddleware');
const {
  createStation,
  updateStation,
  deleteStation
} = require('../controllers/adminStationController');

router.post('/', authenticateToken, requireAdmin, createStation);
router.put('/:id', authenticateToken, requireAdmin, updateStation);
router.delete('/:id', authenticateToken, requireAdmin, deleteStation);

module.exports = router;
