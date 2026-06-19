const express = require('express');
const router = express.Router();

const {
    registerUser,
    loginUser
} = require('../controllers/authController');

// ==========================
// AUTH ROUTES
// ==========================

// Register a new user
router.post('/register', registerUser);

// Login existing user
router.post('/login', loginUser);

module.exports = router;