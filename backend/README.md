# Neura Sync Backend

Backend API for the Neura Sync mental health platform built with Node.js, Express, and MongoDB.

## Features

- User authentication (signup/login)
- Role-based access (Patient/Therapist)
- JWT token-based authorization
- Password hashing with bcrypt
- Input validation with express-validator

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)

## Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Copy `.env` file and update the values
   - Set up MongoDB connection string

4. Start the development server:
   ```bash
   npm run dev
   ```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user info (requires auth)

### Request Examples

#### Signup
```json
POST /api/auth/signup
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "userType": "patient"
}
```

#### Login
```json
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}
```

## Database Setup

### Local MongoDB
1. Install MongoDB Community Server
2. Start MongoDB service
3. Use default connection: `mongodb://localhost:27017/neurasync`

### MongoDB Atlas (Cloud)
1. Create account at mongodb.com
2. Create a cluster
3. Get connection string and update `.env`

## Project Structure

```
backend/
├── models/
│   └── User.js          # User model
├── routes/
│   └── auth.js          # Authentication routes
├── .env                 # Environment variables
├── package.json         # Dependencies
├── server.js           # Main server file
└── README.md           # This file
```

## Next Steps

After setting up the backend:
1. Test the API endpoints with Postman or similar
2. Implement frontend authentication context
3. Add protected routes for dashboards
4. Add user profile management endpoints