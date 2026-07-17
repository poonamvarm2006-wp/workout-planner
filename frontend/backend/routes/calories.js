const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
  calculateCalories,
  getCalories,
} = require("../controllers/caloriesController");

router.post("/calculate", auth, calculateCalories);

router.get("/history", auth, getCalories);

module.exports = router;