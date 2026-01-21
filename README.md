## Overview

This is a Node.js + Express backend that implements user registration, login, and protected routes using JWT authentication.
MongoDB is used for data storage, and passwords are securely hashed using bcrypt.

## Tech Stack

Node.js
Express.js
MongoDB (Mongoose)
JWT
bcrypt
dotenv

## Setup
# Environment Variables (.env)
PORT=3000
MONGO_URI=my_mongodb_uri
JWT_SECRET=my_jwt_secret

# Install & Run
npm install
npm start

Server runs on:
http://localhost:3000

## Authentication Flow

User registers with email and password
Password is hashed using bcrypt
User logs in and receives a JWT token
Token is sent in the Authorization header
Protected routes verify the token before access

## API Endpoints
Register
POST /api/users/register

Login
POST /api/users/login

Protected Route
GET /api/protected
eader:
Authorization: Bearer <token>

## JWT Details

Signed using JWT_SECRET
Expires in 2 hours
Contains only non-sensitive user data

## Testing

Use Postman
Login → copy token
Add token to Authorization header
Access protected route

## Best Practices Used

Environment variables for secrets
Hashed passwords
Stateless authentication
Clean folder structure
Modular routes