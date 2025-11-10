# Property Recommendation System (PRS)

A full-stack web application built with React + Tailwind frontend, pure Node.js backend, and MySQL database.

## Tech Stack

- **Frontend**: React, Tailwind CSS, React Router, Axios, Zustand
- **Backend**: Node.js (HTTP module, no Express), MySQL2, bcrypt, jsonwebtoken
- **Database**: MySQL
- **Authentication**: JWT with role-based access

## Project Structure

```
/
├── frontend/          # React + Tailwind app
├── backend/           # Node.js server (no Express)
└── database/          # MySQL schema and seed files
```

## Setup Instructions

### 1. Database Setup

```bash
# Start MySQL and create database
mysql -u root -p
CREATE DATABASE prs;
USE prs;
SOURCE database/schema.sql;
SOURCE database/seed.sql;
```

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MySQL credentials
npm start
```

Backend will run on http://localhost:5001

### 3. Frontend Setup

```bash
cd frontend
npm install
# Create .env.local file with:
echo "VITE_API_URL=http://localhost:5001" > .env.local
npm run dev
```

Frontend will run on http://localhost:3000

## Demo Credentials

The seed data includes these demo accounts:

- **Admin**: admin@prs.com / Admin@123
- **Seller**: seller@prs.com / Seller@123  
- **Buyer**: buyer@prs.com / Buyer@123

## Features

### Public Pages
- Home page with property search and filtering
- Login/Register pages
- Property details page

### Buyer Features
- Dashboard with recommended properties
- View property inquiries

### Seller Features
- Dashboard to manage property listings
- Add new properties
- View and respond to buyer inquiries

### Admin Features
- System dashboard with statistics
- Approve/reject property listings
- Manage users

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (requires auth)

### Properties
- `GET /api/properties` - List properties (with filters)
- `GET /api/properties/:id` - Get single property
- `POST /api/properties` - Create property (seller/admin)
- `PUT /api/properties/:id` - Update property (seller/admin)
- `DELETE /api/properties/:id` - Delete property (admin only)

### Recommendations
- `GET /api/recommendations/user/:id` - Get recommendations for user

### Inquiries
- `POST /api/inquiries` - Create inquiry (buyer)
- `GET /api/inquiries/property/:id` - Get inquiries for property
- `PUT /api/inquiries/:id/respond` - Respond to inquiry (seller/admin)

### Admin
- `GET /api/admin/users` - List all users (admin)
- `PUT /api/admin/approve-property/:id` - Approve property (admin)
- `PUT /api/admin/reject-property/:id` - Reject property (admin)
- `GET /api/admin/reports` - Get system statistics (admin)

## Security Features

- JWT authentication with 7-day expiration
- Role-based access control (buyer, seller, admin)
- Password hashing with bcrypt
- CORS headers for cross-origin requests
- Input validation and error handling

## Development Notes

- Backend uses pure Node.js HTTP module (no Express)
- Manual routing with URL parsing
- MySQL connection pooling
- Centralized error handling and logging
- Responsive Tailwind CSS design
