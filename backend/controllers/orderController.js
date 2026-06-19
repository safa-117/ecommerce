const db = require('../db');

// ==========================
// PLACE ORDER
// ==========================
const placeOrder = (req, res) => {
    const { user_id, total_amount, address } = req.body;

    if (!user_id || !total_amount || !address) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    // Insert order into database
    const orderSql = `
        INSERT INTO orders (user_id, total_amount, address, status)
        VALUES (?, ?, ?, 'Pending')
    `;

    db.query(orderSql, [user_id, total_amount, address], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database error while placing order"
            });
        }

        const orderId = result.insertId;

        // Clear cart after order
        const clearCartSql = "DELETE FROM cart WHERE user_id = ?";

        db.query(clearCartSql, [user_id], (err2) => {
            if (err2) {
                return res.status(500).json({
                    message: "Order placed but cart not cleared"
                });
            }

            return res.status(201).json({
                message: "Order placed successfully",
                order_id: orderId
            });
        });
    });
};

// ==========================
// GET USER ORDERS
// ==========================
const getOrders = (req, res) => {
    const userId = req.params.userId;

    const sql = `
        SELECT * 
        FROM orders 
        WHERE user_id = ? 
        ORDER BY id DESC
    `;

    db.query(sql, [userId], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database error while fetching orders"
            });
        }

        return res.json(result);
    });
};

module.exports = {
    placeOrder,
    getOrders
};