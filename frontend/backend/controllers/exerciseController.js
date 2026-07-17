const Exercise = require("../models/Exercise");

// Add Exercise
const addExercise = async (req, res) => {
  try {

    const exercise = await Exercise.create(req.body);
    res.status(201).json({
      success: true,
      message: "Exercise Added",
      exercise,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

//All Exercises
const getExercises = async (req, res) => {
  try {

    const exercises = await Exercise.find({user: req.user.id,});
    res.json({
      success: true,
      exercises,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

//Single Exercise
const getExercise = async (req, res) => {
  try {

    const exercise = await Exercise.findById(req.params.id);

    if (!exercise) {
      return res.status(404).json({
        success: false,
        message: "Exercise not found"
      });
    }

    res.status(200).json({
      success: true,
      exercise
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

//Update Exercise
const updateExercise = async (req, res) => {
  try {

    const exercise = await Exercise.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!exercise) {
      return res.status(404).json({
        success: false,
        message: "Exercise not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Exercise updated successfully",
      exercise
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

//Delete Exercise
const deleteExercise = async (req, res) => {
  try {

    const exercise = await Exercise.findByIdAndDelete(req.params.id);

    if (!exercise) {
      return res.status(404).json({
        success: false,
        message: "Exercise not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Exercise deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

module.exports = {addExercise,getExercises,getExercise,updateExercise,deleteExercise};