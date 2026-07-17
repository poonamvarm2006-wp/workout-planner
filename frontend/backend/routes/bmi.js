const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
  calculateBMI,
  getBMIHistory,
} = require("../controllers/bmiController");

router.post("/calculate", auth, calculateBMI);

router.get("/history", auth, getBMIHistory);

module.exports = router;