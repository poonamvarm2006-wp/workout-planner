const Water = require("../models/Water");const addWater = async (req, res) => {
  try {

    const today = new Date().toISOString().split("T")[0];
    let water = await Water.findOne({
      user: req.user.id,
      date: today,
    });

    if (water) {
      water.consumed += req.body.glasses;
      await water.save();
    } else {
      water = await Water.create({
        user: req.user.id,
        date: today,
        consumed: req.body.glasses,
      });
    }

    res.status(200).json({
      success: true,
      message: "Water Intake Updated",
      water,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

//get water
const getWater = async (req, res) => {
  try {

    const today = new Date().toISOString().split("T")[0];

    const water = await Water.findOne({
      user: req.user.id,
      date: today,
    });

    res.status(200).json({
      success: true,
      water,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {addWater,getWater};