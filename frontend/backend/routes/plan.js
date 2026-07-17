const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

const {
  addPlan,
  getPlans,
  getTodayPlan,
  updatePlan,
  deletePlan,
} = require("../controllers/planController");

// Admin Only
router.post("/add", auth, admin, addPlan);
router.put("/update/:id", auth, admin, updatePlan);
router.delete("/delete/:id", auth, admin, deletePlan);

// Logged-in Users
router.get("/all", auth, getPlans);
router.get("/today", auth, getTodayPlan);

module.exports = router;