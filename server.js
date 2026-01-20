require("dotenv").config(); // Load environment variables from a .env file into process.env
const express = require("express"); // Import the Express library
const app = express(); // Create an instance of an Express application
const connectDB = require("./db/connection"); //import the DB connection
const jwt = require("jsonwebtoken");
const secret = process.env.JWT_SECRET;

if (!secret) {
   console.error("JWT_SECRET is not defined!");
   process.exit(1); // stop server if secret missing
}

// Set the port for the server to listen on
// If process.env.PORT is defined , use it; otherwise default to 3001
const PORT = process.env.PORT || 3001;

// Import the movie routes defined in routes/movieRoutes.js
const userRoutes = require("./routes/userRoutes");

// Middleware to parse incoming JSON request bodies
// This allows us to access req.body for POST/PUT requests
app.use(express.json());
app.use(express.urlencoded());

// Connect to database
connectDB();

// User routes
app.use("/api/users", require("./routes/userRoutes"));
//protected route
app.get("/api/protected", (req, res) => {
   let token = req.headers.authorization;

   // "Bearer <token>"
   if (token) {
      token = token.split(" ").pop().trim();
   }

   if (!token) {
      return res.status(401).json({ message: "No token found!" });
   }

   try {
      // The decoded object will contain the original payload ({ data: { _id, ... } })
      const { data } = jwt.verify(token, secret, { maxAge: "2h" });
      req.user = data; // Attach user data to the request object
      return res.json({ message: "You are authorized", user: req.user });
   } catch {
      return res.status(401).json({ message: "Invalid token!" });
   }
});

// Start server
app.listen(PORT, () => {
   console.log(`Server running on port ${PORT}`);
});
