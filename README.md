# ⚡ ElectroShop — Electronics E-Commerce Store

A full-stack electronics store for selling ESP32, Arduino, sensors, modules, and more.

## Tech Stack
- **Frontend**: React.js, React Router, Axios, React Toastify
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Auth**: JWT (JSON Web Tokens) + bcrypt

## Project Structure
```
electroshop/
├── backend/
│   ├── middleware/auth.js       # JWT protect + admin middleware
│   ├── models/
│   │   ├── Product.js           # Product schema (with tags, originalPrice)
│   │   ├── User.js              # User schema with cart
│   │   └── Order.js             # Order schema
│   ├── routes/
│   │   ├── auth.js              # Register, Login, Me, Create-Admin
│   │   ├── products.js          # CRUD + seed electronics data
│   │   ├── orders.js            # Place order, My orders, Admin orders
│   │   └── cart.js              # Add, update, remove, clear cart
│   ├── server.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── public/index.html
    └── src/
        ├── App.js               # Routes + Auth/Admin protection
        ├── api.js               # Axios instance with JWT interceptor
        ├── index.js
        ├── context/
        │   ├── AuthContext.js   # Login, logout, userInfo state
        │   └── CartContext.js   # Cart CRUD, count, total
        ├── components/
        │   ├── Navbar.js        # Sticky nav with cart badge
        │   └── ProductCard.js   # Card with tags, discount badge, stock
        └── pages/
            ├── Home.js          # Product grid, search, category filter, sort
            ├── ProductDetail.js # Full detail, qty, add to cart
            ├── Cart.js          # Cart items, quantity control, summary
            ├── Checkout.js      # Shipping form, payment method, place order
            ├── OrderDetail.js   # Order confirmation + details
            ├── MyOrders.js      # User order history
            ├── Login.js
            ├── Register.js
            └── Admin.js         # Product CRUD + order status management
```

## Setup

### Backend
```bash
cd backend
npm install
# Edit .env: set MONGO_URI and JWT_SECRET
npm start
```

### Frontend
```bash
cd frontend
npm install
npm start
```

### Seed Products
After starting, go to Admin panel → click "Seed Demo Electronics Data"
OR call: `POST /api/products/seed/data`

### Create Admin User
```
POST /api/auth/create-admin
{ "name": "Admin", "email": "admin@electroshop.com", "password": "admin123", "secretKey": "ADMIN_SECRET_2024" }
```

## Categories
- Microcontrollers (ESP32, Arduino, Raspberry Pi Pico)
- Sensors (DHT22, HC-SR04, MPU-6050, BMP280)
- Displays (LCD, OLED)
- Power (Li-Po, TP4056 charger)
- Components (jumper wires, breadboard, resistors)
- Modules (L298N motor driver)
- Tools (soldering iron)
