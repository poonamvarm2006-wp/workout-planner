const mongoose = require("mongoose");

const sleepSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    date: {
      type: String,
      required: true,
    },

    sleepHours: {
      type: Number,
      required: true,
    },

    quality: {
      type: String,
      enum: ["Poor", "Average", "Good", "Excellent"],
      default: "Good",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Sleep", sleepSchema);