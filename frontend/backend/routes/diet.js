const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

const {
  addDiet,
  getAllDiets,
  getDiet,
} = require("../controllers/dietController");

// Admin Only
router.post("/add", auth, admin, addDiet);

// Logged-in Users
router.get("/all", auth, getAllDiets);
router.get("/recommend", auth, getDiet);

module.exports = router;