const Calories = require("../models/Calories");

//calculate Calories
const calculateCalories = async (req, res) => {
  try {

    const {
      age,
      gender,
      height,
      weight,
      activityLevel,
      goal,
    } = req.body;

    let bmr = 0;

    if (gender === "Male") {

      bmr =
        10 * weight +
        6.25 * height -
        5 * age +
        5;

    } else {

      bmr =
        10 * weight +
        6.25 * height -
        5 * age -
        161;

    }

    let factor = 1.2;
    if (activityLevel === "Light") factor = 1.375;
    if (activityLevel === "Moderate") factor = 1.55;
    if (activityLevel === "Active") factor = 1.725;
    if (activityLevel === "Very Active") factor = 1.9;


    const dailyCalories = Math.round(bmr * factor);
    let targetCalories = dailyCalories;
    if (goal === "Weight Loss")
      targetCalories -= 500;
    if (goal === "Weight Gain")
      targetCalories += 500;
    if (goal === "Muscle Building")
      targetCalories += 300;

    const result = await Calories.create({
      user: req.user.id,
      age,
      gender,
      height,
      weight,
      activityLevel,
      goal,
      bmr: Math.round(bmr),
      dailyCalories,
      targetCalories,
    });

    res.status(201).json({
      success: true,
      message: "Calories Calculated Successfully",
      result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//get calories
const getCalories = async (req, res) => {

  try {
    const history = await Calories.find({
      user: req.user.id,
    });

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

module.exports = {calculateCalories,getCalories};