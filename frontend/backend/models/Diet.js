const mongoose = require("mongoose");

const dietSchema = new mongoose.Schema(
  {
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

    mealType: {
      type: String,
      enum: [
        "Breakfast",
        "Lunch",
        "Dinner",
        "Snack",
      ],
      required: true,
    },

    foodName: {
      type: String,
      required: true,
    },

    calories: {
      type: Number,
      required: true,
    },

    protein: {
      type: Number,
      default: 0,
    },

    carbs: {
      type: Number,
      default: 0,
    },

    fats: {
      type: Number,
      default: 0,
    }
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Diet", dietSchema);