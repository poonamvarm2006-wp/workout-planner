const BMI = require("../models/BMI");

const calculateBMI = async (req, res) => {
  try {

    const { height, weight } = req.body;

    if (!height || !weight) {
      return res.status(400).json({
        success: false,
        message: "Height and Weight are required",
      });
    }

    const bmi = weight / ((height / 100) * (height / 100));

    let status = "";

    if (bmi < 18.5) {
      status = "Underweight";
    } else if (bmi < 25) {
      status = "Normal";
    } else if (bmi < 30) {
      status = "Overweight";
    } else {
      status = "Obese";
    }

    const result = await BMI.create({
      user: req.user.id,
      height,
      weight,
      bmi: bmi.toFixed(2),
      status,
    });

    res.status(201).json({
      success: true,
      message: "BMI Calculated Successfully",
      result,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const getBMIHistory = async (req, res) => {
  try {

    const history = await BMI.find({ user: req.user.id });

    res.json({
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

module.exports = {calculateBMI,getBMIHistory};