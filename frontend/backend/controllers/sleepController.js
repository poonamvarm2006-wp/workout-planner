const Sleep = require("../models/Sleep");const addSleep = async (req, res) => {
  try {

    const { sleepHours, quality } = req.body;

    const today = new Date().toISOString().split("T")[0];

    let sleep = await Sleep.findOne({
      user: req.user.id,
      date: today,
    });

    if (sleep) {
      sleep.sleepHours = sleepHours;
      sleep.quality = quality;

      await sleep.save();
    } else {

      sleep = await Sleep.create({
        user: req.user.id,
        date: today,
        sleepHours,
        quality,
      });

    }

    res.status(200).json({
      success: true,
      message: "Sleep Record Saved",
      sleep,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

//todays sleep
  const getSleep = async (req, res) => {
  try {

    const today = new Date().toISOString().split("T")[0];

    const sleep = await Sleep.findOne({
      user: req.user.id,
      date: today,
    });

    res.status(200).json({
      success: true,
      sleep,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};
module.exports = {addSleep,getSleep};
