const Diet = require("../models/Diet");
const User = require("../models/User");

// add diet
const addDiet = async (req, res) => {
  try {

    const diet = await Diet.create(req.body);
    res.status(201).json({
      success: true,
      message: "Diet Added Successfully",
      diet,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// all diet
const getAllDiets = async (req, res) => {

  try {

    const diets = await Diet.find();
    res.status(200).json({
      success: true,
      diets,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

//get diet
const getDiet = async (req, res) => {

  try {

    const user = await User.findById(req.user.id);

    const diets = await Diet.find({
      goal: user.goal,
    });

    res.status(200).json({
      success: true,
      goal: user.goal,
      diets,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

module.exports = {addDiet,getAllDiets,getDiet};


