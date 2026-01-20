const express = require("express");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const secret = process.env.JWT_SECRET;
const expiration = "2h";
const router = express.Router();
const bcrypt = require("bcrypt");

/**
 * REGISTER USER
 * POST /api/users/register
 */
router.post("/register", async (req, res) => {
   try {
      const user = await User.create(req.body);
      res.status(201).json({ message: "User created", user });
   } catch (err) {
      res.status(400).json({ error: err.message });
   }
});

/**
 * LOGIN USER
 * POST /api/users/login
 */
router.post("/login", async (req, res) => {
   try {
      const { email, password } = req.body;

      // Find user by email
      const user = await User.findOne({ email });
      if (!user) {
         return res.status(400).json({
            message: "Incorrect email or password",
         });
      }

      // Check password
      const correctPw = await user.isCorrectPassword(password);
      if (!correctPw) {
         return res.status(400).json({
            message: "Incorrect email or password",
         });
      }

      // JWT payload (NON-SENSITIVE data only)
      const payload = {
         _id: user._id,
         username: user.username,
      };

      // Sign token
      const token = jwt.sign({ data: payload }, secret, {
         expiresIn: expiration,
      });

      // Send the token back to the client
      res.json({ token, user });
   } catch (err) {
      res.status(500).json({ error: err.message });
   }
});

module.exports = router;
