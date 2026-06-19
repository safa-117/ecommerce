const express = require('express');
const router = express.Router();

const {
    placeOrder,
    getOrders
} = require('../controllers/orderController');

// ==========================
// ORDER ROUTES
// ==========================

// Place a new order
router.post('/place', placeOrder);

// Get all orders of a specific user
router.get('/:userId', getOrders);

module.exports = router;