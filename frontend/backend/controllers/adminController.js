const User = require("../models/User");
const Exercise = require("../models/Exercise");
const WorkoutPlan = require("../models/WorkoutPlan");
const Diet = require("../models/Diet");

//dashboard API
const getDashboard = async (req, res) => {

  try {
    const totalUsers = await User.countDocuments();
    const totalExercises = await Exercise.countDocuments();
    const totalPlans = await WorkoutPlan.countDocuments();
    const totalDiets = await Diet.countDocuments();

    res.status(200).json({
      success: true,
      dashboard: {
        totalUsers,
        totalExercises,
        totalPlans,
        totalDiets,
      },
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//all users
const getUsers = async (req, res) => {

  try {
    const users = await User.find().select("-password");
    res.status(200).json({
      success: true,
      users,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//delete user
const deleteUser = async (req, res) => {

  try {

    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "User Deleted Successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {getDashboard,getUsers,deleteUser};