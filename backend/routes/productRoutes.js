const express = require('express');
const router = express.Router();

const {
    getProducts,
    getProductById,
    addProduct
} = require('../controllers/productController');

// ==========================
// PRODUCT ROUTES
// ==========================

// Get all products
router.get('/', getProducts);

// Get single product by ID
router.get('/:id', getProductById);

// Add new product
router.post('/add', addProduct);

module.exports = router;