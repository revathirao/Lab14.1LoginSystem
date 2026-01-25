require("dotenv").config(); // Load environment variables from a .env file into process.env
const express = require("express"); // Import the Express library,which is used to create web servers and handle routing
const app = express(); // Create an instance of an Express application.`app` will be used to define routes, middleware, and start the server
const connectDB = require("./db/connection"); //import the DB connection
const jwt = require("jsonwebtoken"); // Import jsonwebtoken library for creating and verifying JWT tokens
const userRoutes = require("./routes/userRoutes"); // Import the user routes defined in routes/userRoutes.js
// Get the JWT secret key from environment variables
// This secret is used to sign and verify JWTs
const secret = process.env.JWT_SECRET;

if (!secret) {
   // Log an error if JWT secret is missing
   console.error("JWT_SECRET is not defined!");
   // Stop the server immediately to prevent running without a secret
   process.exit(1); // stop server if secret missing
}

// Set the port for the server to listen on
// If process.env.PORT is defined , use it; otherwise default to 3001
const PORT = process.env.PORT || 3001;

// Middleware to parse incoming JSON request bodies
// This allows us to access req.body for POST/PUT requests
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to database
connectDB();

// User routes
// Any request starting with /api/users will be handled by userRoutes
// e.g., GET /api/users, POST /api/users/register
app.use("/api/users", require("./routes/userRoutes"));

//protected route
app.get("/api/protected", (req, res) => {
   // Read the token from the Authorization header
   let token = req.headers.authorization;

   // "Bearer <token>"
   // Format is expected as "Bearer <token>"
   if (token) {
      // Remove "Bearer" prefix and get only the token value
      token = token.split(" ").pop().trim();
   }

   if (!token) {
      // Return 401 Unauthorized if no token is provided
      return res.status(401).json({ message: "No token found!" });
   }

   try {
      // The decoded object will contain the original payload ({ data: { _id, ... } })
      // Verify the token using the JWT secret and set a max expiration of 2 hours
      // If valid, decode the payload which usually contains user info
      const { data } = jwt.verify(token, secret, { maxAge: "2h" });
      req.user = data; // Attach user data to the request object for further use
      // Respond with a success message and the user data
      return res.json({ message: "You are authorized", user: req.user });
   } catch {
      // If token verification fails, return 401 Unauthorized
      return res.status(401).json({ message: "Invalid token!" });
   }
});

// Start server
app.listen(PORT, () => {
   console.log(`Server running on port ${PORT}`);
});
