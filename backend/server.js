const express = require('express');
const cors = require('cors');

const db = require('./db'); // MySQL connection

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();

// ==========================
// MIDDLEWARE
// ==========================
app.use(cors());
app.use(express.json());

// ==========================
// TEST ROUTE
// ==========================
app.get('/', (req, res) => {
    res.json({
        message: "E-Commerce API is Running Successfully"
    });
});

// ==========================
// DATABASE CHECK
// ==========================
db.connect((err) => {
    if (err) {
        console.log("❌ Database Connection Failed:", err);
    } else {
        console.log("✅ MySQL Connected Successfully");
    }
});

// ==========================
// ROUTES
// ==========================
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);

// ==========================
// START SERVER
// ==========================
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});