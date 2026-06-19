# 🛒 E-Commerce Web Application

## 📌 Overview

This is a Full Stack E-Commerce Web Application developed using **HTML, CSS, JavaScript, Node.js, Express.js, and MySQL**.

The application allows users to browse products, register/login, add products to cart, and place orders. The backend is built using Node.js and Express.js with MySQL database integration for storing users, products, cart, and order data.

---

## ✨ Features

- 🛍️ Product catalog display
- 👤 User registration and login
- 🛒 Add to cart functionality
- 📦 Order placement system
- 🔐 Authentication system (basic)
- 🧑‍💼 Admin product management (basic)
- 🌐 REST API backend integration
- 💾 MySQL database storage
- 📱 Responsive frontend UI

---

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla JS)

### Backend
- Node.js
- Express.js

### Database
- MySQL

---

## 📁 Project Structure

```
ecommerce-app/
│
├── backend/
│   ├── server.js
│   ├── db.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── cartRoutes.js
│   │   └── orderRoutes.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── cartController.js
│   │   └── orderController.js
│
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── cart.html
│   ├── checkout.html
│   ├── admin.html
│   ├── style.css
│   └── script.js
│
├── package.json
├── package-lock.json
├── README.md
```

---

## 🗄️ Database Details

### Database Name:
```
ecommerce_db
```

### Tables:
- users
- products
- cart
- orders

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone <repository-url>
```

---

### 2️⃣ Navigate to Backend Folder
```bash
cd backend
```

---

### 3️⃣ Install Dependencies
```bash
npm install
```

---

### 4️⃣ Setup MySQL Database

Create database:
```sql
CREATE DATABASE ecommerce_db;
```

Create required tables:
- users
- products
- cart
- orders

---

### 5️⃣ Start Backend Server
```bash
node server.js
```

---

## 🌐 Server Runs On
```
http://localhost:5000
```

---

## 📡 API Endpoints

### 🔐 Authentication
```
POST /api/auth/register   → Register user
POST /api/auth/login      → Login user
```

### 🛍️ Products
```
GET  /api/products        → Get all products
POST /api/products/add    → Add product
```

### 🛒 Cart
```
POST /api/cart/add        → Add to cart
GET  /api/cart/:userId    → Get cart items
```

### 📦 Orders
```
POST /api/orders/place    → Place order
GET  /api/orders/:userId  → Get user orders
```

---

## 🚀 Future Enhancements

- 🔐 JWT Authentication
- 💳 Payment Gateway Integration
- 🖼️ Product Image Upload
- 📊 Admin Dashboard UI
- 🔍 Product Search & Filters
- 📱 Fully responsive mobile design

---

## 👨‍💻 Author

SAFA 
CSE (AI & ML) Student  
Full Stack Developer | AI Enthusiast

---

## 📜 License

This project is created for educational and learning purposes.