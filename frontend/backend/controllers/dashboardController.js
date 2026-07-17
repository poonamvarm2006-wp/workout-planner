const User = require("../models/User");
const BMI = require("../models/BMI");
const Water = require("../models/Water");
const Sleep = require("../models/Sleep");
const Calories = require("../models/Calories");
const WorkoutHistory = require("../models/WorkoutHistory");

const getDashboard = async (req, res) => {

  try {

    const userId = req.user.id;
    const user = await User.findById(userId).select("-password");
    const latestBMI = await BMI.findOne({ user: userId }).sort({ createdAt: -1 });
    const latestCalories = await Calories.findOne({ user: userId }).sort({ createdAt: -1 });
    const today = new Date().toISOString().split("T")[0];

    const water = await Water.findOne({
      user: userId,
      date: today
    });

    const sleep = await Sleep.findOne({
      user: userId,
      date: today
    });

    const completedWorkout = await WorkoutHistory.countDocuments({
      user: userId
    });

    res.status(200).json({
      success: true,
      dashboard: {
        user,
        bmi: latestBMI,
        calories: latestCalories,
        water,
        sleep,
        completedWorkout
      }
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {getDashboard};