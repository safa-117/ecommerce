const express = require('express');
const router = express.Router();

const {
    addToCart,
    getCartItems,
    removeFromCart
} = require('../controllers/cartController');

// ==========================
// CART ROUTES
// ==========================

// Add item to cart
router.post('/add', addToCart);

// Get all cart items for a specific user
router.get('/:userId', getCartItems);

// Remove item from cart
router.delete('/:cartId', removeFromCart);

module.exports = router;