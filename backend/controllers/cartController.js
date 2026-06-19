const db = require('../db');

// ==========================
// ADD TO CART
// ==========================
const addToCart = (req, res) => {
    const { user_id, product_id, quantity } = req.body;

    if (!user_id || !product_id) {
        return res.status(400).json({
            message: "User ID and Product ID required"
        });
    }

    const sql = "INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)";

    db.query(sql, [user_id, product_id, quantity || 1], (err) => {
        if (err) {
            return res.status(500).json({
                message: "Database error"
            });
        }

        return res.status(201).json({
            message: "Product added to cart successfully"
        });
    });
};

// ==========================
// GET CART ITEMS
// ==========================
const getCartItems = (req, res) => {
    const userId = req.params.userId;

    const sql = `
        SELECT 
            cart.id AS cart_id,
            products.id AS product_id,
            products.name,
            products.price,
            products.image,
            cart.quantity
        FROM cart
        JOIN products ON cart.product_id = products.id
        WHERE cart.user_id = ?
    `;

    db.query(sql, [userId], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database error"
            });
        }

        return res.json(result);
    });
};

// ==========================
// REMOVE FROM CART
// ==========================
const removeFromCart = (req, res) => {
    const cartId = req.params.cartId;

    const sql = "DELETE FROM cart WHERE id = ?";

    db.query(sql, [cartId], (err) => {
        if (err) {
            return res.status(500).json({
                message: "Database error"
            });
        }

        return res.json({
            message: "Item removed from cart"
        });
    });
};

module.exports = {
    addToCart,
    getCartItems,
    removeFromCart
};