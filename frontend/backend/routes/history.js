const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
  completeWorkout,
  getHistory,
} = require("../controllers/historyController");

router.post("/complete", auth, completeWorkout);

router.get("/", auth, getHistory);

module.exports = router;