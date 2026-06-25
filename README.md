# Authentication API

A complete Node.js/Express authentication system with JWT tokens.

## Features

- User registration with password hashing
- User login with JWT token generation
- Protected routes with JWT authentication
- Input validation
- User profile endpoint

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file in the root directory:

```
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

## API Endpoints

### Auth Routes

#### Register
- **POST** `/api/auth/register`
- Body: `{ "username": "string", "email": "string", "password": "string" }`
- Response: `{ "message": "User registered successfully", "token": "jwt_token", "user": {...} }`

#### Login
- **POST** `/api/auth/login`
- Body: `{ "email": "string", "password": "string" }`
- Response: `{ "message": "Login successful", "token": "jwt_token", "user": {...} }`

### User Routes

#### Get Profile (Protected)
- **GET** `/api/users/profile`
- Headers: `Authorization: Bearer <jwt_token>`
- Response: User object (without password)

## Running the Server

```bash
node src/server.js
```

Server runs on port 3001 by default.

## Project Structure

```
src/
├── app.js
├── server.js
├── config/
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── user.controller.js
│   └── database.js
├── middleware/
│   ├── auth.middleware.js
│   └── validation.middleware.js
├── models/
│   └── user.model.js
└── routes/
    ├── auth.routes.js
    └── user.routes.js
```

## Important Notes

- Make sure to whitelist your IP address in MongoDB Atlas
- Change the JWT_SECRET in production
- Token expires in 1 hour
