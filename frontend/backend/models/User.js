const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
    },

    age: {
      type: Number,
      default: null,
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      default: "Other",
    },

    height: {
      type: Number,
      default: null,
    },

    weight: {
      type: Number,
      default: null,
    },

    goal: {
      type: String,
      enum: [
        "Weight Loss",
        "Weight Gain",
        "Muscle Building",
        "Fitness"
      ],
      default: "Fitness",
    },

    role: {
    type: String,
    enum: ["User", "Admin"],
    default: "User"
},
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);