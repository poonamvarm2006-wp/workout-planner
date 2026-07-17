const WorkoutHistory = require("../models/WorkoutHistory");const completeWorkout = async (req, res) => {
  try {

    //complet history
    const history = await WorkoutHistory.create({
      user: req.user.id,
      plan: req.body.plan,
      caloriesBurned: req.body.caloriesBurned,
    });

    res.status(201).json({
      success: true,
      message: "Workout Completed Successfully",
      history,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

//get history
const getHistory = async (req, res) => {
  try {

    const history = await WorkoutHistory.find({
      user: req.user.id,
    }).populate("plan");

    res.status(200).json({
      success: true,
      history,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {completeWorkout,getHistory};