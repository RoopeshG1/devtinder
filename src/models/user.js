const mongoose = require("mongoose");
const validator = require("validator");

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true
    },
    lastName: {
      type: String,
      trim: true
    },
    age: {
      type: Number,
      min: 18,
      default: 20
    },
    emailId: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      validate: {   // ✅ fixed (Validate → validate)
        validator(value) {
          if (!validator.isEmail(value)) {
            throw new Error("Invalid email address " + value); // ✅ fixed typo
          }
        }
      }
    },
    password: {
      type: String,
      required: true
    },
    gender: {
      type: String,
      enum: ["M", "F", "Other"]
    }
  },
  {
    timestamps: true
  }
);

const User = mongoose.model("User", userSchema);

module.exports = User;