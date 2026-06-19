const db = require('../db');

// ==========================
// GET ALL PRODUCTS
// ==========================
const getProducts = (req, res) => {
    const sql = "SELECT * FROM products";

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database error"
            });
        }

        return res.status(200).json(result);
    });
};

// ==========================
// GET PRODUCT BY ID
// ==========================
const getProductById = (req, res) => {
    const id = req.params.id;

    const sql = "SELECT * FROM products WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database error"
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        return res.status(200).json(result[0]);
    });
};

// ==========================
// ADD PRODUCT (ADMIN)
// ==========================
const addProduct = (req, res) => {
    const { name, description, price, image } = req.body;

    if (!name || !price) {
        return res.status(400).json({
            message: "Name and price are required"
        });
    }

    const sql = `
        INSERT INTO products (name, description, price, image)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [name, description, price, image], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database error"
            });
        }

        return res.status(201).json({
            message: "Product added successfully",
            product_id: result.insertId
        });
    });
};

// ==========================
// EXPORT
// ==========================
module.exports = {
    getProducts,
    getProductById,
    addProduct
};