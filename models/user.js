const mongoose = require("mongoose"); // Import Mongoose for MongoDB interactions
const bcrypt = require("bcrypt"); // Import bcrypt for password hashing

// Define user schema
const userSchema = new mongoose.Schema({
   username: {
      type: String,
      required: [true, "Username is required."],
      unique: true,
      trim: true,
   },
   email: {
      type: String,
      required: [true, "Email is required."],
      unique: true,
      lowercase: true,
   },
   password: {
      type: String,
      required: [true, "Pasword is required."],
   },
});

// Set up pre-save middleware to create password
/**Middleware: runs before saving a user
 * Hash password before saving
 */
userSchema.pre("save", async function (next) {
   // Only hash password if new or modified
   if (this.isNew || this.isModified("password")) {
      const saltRounds = 10; // Number of hashing rounds
      this.password = await bcrypt.hash(this.password, saltRounds); // Hash password
   }
});

/**
 * Compare passwords
 * Method to compare entered password with hashed password
 */
userSchema.methods.isCorrectPassword = async function (password) {
   return bcrypt.compare(password, this.password); // Returns true/false
};

// Export model
const User = mongoose.model("User", userSchema);
module.exports = User;
