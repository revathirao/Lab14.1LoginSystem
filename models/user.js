const mongoose = require("mongoose");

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
/**
 * Hash password before saving
 */
userSchema.pre("save", async function (next) {
   if (this.isNew || this.isModified("password")) {
      const saltRounds = 10;
      this.password = await bcrypt.hash(this.password, saltRounds);
   }
   next();
});

/**
 * Compare passwords
 */
userSchema.methods.isCorrectPassword = async function (password) {
   return bcrypt.compare(password, this.password);
};

// module.exports = mongoose.model("User", userSchema);
const User = mongoose.model("User", userSchema);
module.exports = User;
