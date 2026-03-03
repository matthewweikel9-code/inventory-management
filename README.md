# Inventory and Order Management System

A full-stack web application for managing inventory and orders, built with React, Node.js, Express, and MongoDB.

## Features

- **Dashboard**: Real-time charts showing sales trends, order statistics, and low-stock alerts
- **Product Management**: Add, edit, delete products with stock tracking
- **Order Management**: Create, view, and update orders with automatic inventory deduction
- **User Management**: Role-based access control (Admin vs Regular User)
- **Authentication**: Secure JWT-based authentication
- **Low Stock Alerts**: Automatic notifications when products fall below threshold
- **CSV Export**: Export products and orders data to CSV files
- **Responsive Design**: Mobile-friendly interface with TailwindCSS

## Tech Stack

### Frontend
- React 18
- TailwindCSS
- React Router DOM
- Recharts (for charts)
- Axios
- React Hot Toast

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing
- json2csv for exports

## Project Structure

```
inventory-management/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database connection
│   ├── middleware/
│   │   └── auth.js               # Authentication middleware
│   ├── models/
│   │   ├── User.js               # User model
│   │   ├── Product.js            # Product model
│   │   └── Order.js              # Order model
│   ├── routes/
│   │   ├── auth.js               # Auth routes
│   │   ├── users.js              # User routes
│   │   ├── products.js           # Product routes
│   │   └── orders.js             # Order routes
│   ├── .env.example              # Environment variables template
│   ├── package.json
│   └── server.js                 # Entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx        # Main layout with sidebar
│   │   │   ├── PrivateRoute.jsx  # Protected route wrapper
│   │   │   └── AdminRoute.jsx    # Admin-only route wrapper
│   │   ├── context/
│   │   │   └── AuthContext.jsx   # Authentication context
│   │   ├── pages/
│   │   │   ├── Login.jsx         # Login page
│   │   │   ├── Register.jsx      # Registration page
│   │   │   ├── Dashboard.jsx     # Dashboard with charts
│   │   │   ├── Products.jsx      # Products list
│   │   │   ├── ProductForm.jsx   # Add/Edit product
│   │   │   ├── Orders.jsx        # Orders list
│   │   │   ├── OrderForm.jsx     # Create order
│   │   │   ├── OrderDetails.jsx  # Order details view
│   │   │   └── Users.jsx         # User management
│   │   ├── services/
│   │   │   └── api.js            # API service layer
│   │   ├── App.jsx               # Main app with routing
│   │   ├── main.jsx              # Entry point
│   │   └── index.css             # Global styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file from the example:
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your settings:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/inventory_management
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRE=7d
   NODE_ENV=development
   ```

5. Start the server:
   ```bash
   # Development mode with auto-reload
   npm run dev
   
   # Production mode
   npm start
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file (optional, for custom API URL):
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open http://localhost:3000 in your browser

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Users (Admin only)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Products
- `GET /api/products` - Get all products (with pagination, filtering)
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/low-stock` - Get low stock products
- `GET /api/products/export` - Export products to CSV (Admin)
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)
- `PATCH /api/products/:id/stock` - Update stock

### Orders
- `GET /api/orders` - Get all orders (with pagination, filtering)
- `GET /api/orders/:id` - Get order by ID
- `GET /api/orders/stats` - Get order statistics (Admin)
- `GET /api/orders/export` - Export orders to CSV (Admin)
- `POST /api/orders` - Create order
- `PUT /api/orders/:id` - Update order status (Admin)
- `DELETE /api/orders/:id` - Delete order (Admin)

## User Roles

### Admin
- Full access to all features
- Manage products (add, edit, delete)
- View all orders
- Manage users
- Export data to CSV

### Regular User
- View products
- Create and view own orders
- View dashboard

## Deployment

### Backend Deployment (Render)

1. Create a new Web Service on [Render](https://render.com)
2. Connect your GitHub repository
3. Configure the service:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Add environment variables:
   - `MONGODB_URI` - Your MongoDB Atlas connection string
   - `JWT_SECRET` - A secure random string
   - `JWT_EXPIRE` - Token expiration (e.g., `7d`)
   - `NODE_ENV` - `production`

### Backend Deployment (Heroku)

1. Install Heroku CLI and login
2. Create a new app:
   ```bash
   heroku create your-app-name
   ```
3. Set environment variables:
   ```bash
   heroku config:set MONGODB_URI=your_mongodb_uri
   heroku config:set JWT_SECRET=your_secret
   heroku config:set JWT_EXPIRE=7d
   heroku config:set NODE_ENV=production
   ```
4. Deploy:
   ```bash
   git subtree push --prefix backend heroku main
   ```

### Frontend Deployment (Vercel)

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```
2. Navigate to frontend directory and deploy:
   ```bash
   cd frontend
   vercel
   ```
3. Set environment variable in Vercel dashboard:
   - `VITE_API_URL` - Your backend API URL (e.g., `https://your-backend.onrender.com/api`)

### Frontend Deployment (Netlify)

1. Build the frontend:
   ```bash
   cd frontend
   npm run build
   ```
2. Deploy using Netlify CLI or drag-and-drop the `dist` folder to Netlify
3. Create `_redirects` file in `public` folder for SPA routing:
   ```
   /*    /index.html   200
   ```
4. Set environment variable:
   - `VITE_API_URL` - Your backend API URL

## Creating an Admin User

By default, all registered users have the "user" role. To create an admin:

1. Register a new user through the app
2. Connect to MongoDB and update the user's role:
   ```javascript
   db.users.updateOne(
     { email: "admin@example.com" },
     { $set: { role: "admin" } }
   )
   ```

Or create a seed script in the backend:

```javascript
// backend/seed.js
const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const seedAdmin = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  
  await User.create({
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin'
  });
  
  console.log('Admin user created');
  process.exit();
};

seedAdmin();
```

Run with: `node seed.js`

## License

MIT License
