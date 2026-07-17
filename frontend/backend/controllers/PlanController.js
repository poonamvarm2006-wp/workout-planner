const WorkoutPlan = require("../models/WorkoutPlan");

// Add Workout Plan
const addPlan = async (req, res) => {
  try {
    const plan = await WorkoutPlan.create(req.body);

    res.status(201).json({
      success: true,
      message: "Workout Plan Added",
      plan,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Workout Plans
const getPlans = async (req, res) => {
  try {
    const plans = await WorkoutPlan.find().populate("exercises");

    res.status(200).json({
      success: true,
      plans,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//Get Today's Plan
const getTodayPlan = async (req, res) => {
  try {

    const today = new Date().toLocaleString("en-US", {
      weekday: "long",
    });

    const plan = await WorkoutPlan.find({
      day: today,
    }).populate("exercises");

    res.status(200).json({
      success: true,
      day: today,
      plan,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

//Update Workout Plan
const updatePlan = async (req, res) => {
  try {

    const plan = await WorkoutPlan.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!plan) {
      return res.status(404).json({
        success: false,
        message: "Workout Plan Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Workout Plan Updated",
      plan,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

//Delete Workout Plan
const deletePlan = async (req, res) => {
  try {

    const plan = await WorkoutPlan.findByIdAndDelete(req.params.id);

    if (!plan) {
      return res.status(404).json({
        success: false,
        message: "Workout Plan Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Workout Plan Deleted Successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {addPlan,getPlans,getTodayPlan,updatePlan,deletePlan};