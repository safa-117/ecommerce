const db = require('../db');

// ==========================
// REGISTER USER
// ==========================
const registerUser = (req, res) => {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    // Check if user already exists
    const checkUser = "SELECT * FROM users WHERE email = ?";

    db.query(checkUser, [email], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database error"
            });
        }

        if (result.length > 0) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        // Insert new user
        const insertUser =
            "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'user')";

        db.query(insertUser, [name, email, password], (err) => {
            if (err) {
                return res.status(500).json({
                    message: "Error registering user"
                });
            }

            return res.status(201).json({
                message: "User registered successfully"
            });
        });
    });
};

// ==========================
// LOGIN USER
// ==========================
const loginUser = (req, res) => {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
        return res.status(400).json({
            message: "Email and password required"
        });
    }

    const sql = "SELECT * FROM users WHERE email = ? AND password = ?";

    db.query(sql, [email, password], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database error"
            });
        }

        if (result.length > 0) {
            return res.status(200).json({
                message: "Login successful",
                user: {
                    id: result[0].id,
                    name: result[0].name,
                    email: result[0].email,
                    role: result[0].role
                }
            });
        } else {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }
    });
};

module.exports = {
    registerUser,
    loginUser
};