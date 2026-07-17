const mongoose = require("mongoose");

const caloriesSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    age: {
      type: Number,
      required: true,
    },

    gender: {
      type: String,
      enum: ["Male", "Female"],
      required: true,
    },

    height: {
      type: Number,
      required: true,
    },

    weight: {
      type: Number,
      required: true,
    },

    activityLevel: {
      type: String,
      enum: [
        "Sedentary",
        "Light",
        "Moderate",
        "Active",
        "Very Active",
      ],
      required: true,
    },

    goal: {
      type: String,
      enum: [
        "Weight Loss",
        "Weight Gain",
        "Muscle Building",
        "Fitness",
      ],
      required: true,
    },

    bmr: Number,

    dailyCalories: Number,

    targetCalories: Number,

  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Calories", caloriesSchema);