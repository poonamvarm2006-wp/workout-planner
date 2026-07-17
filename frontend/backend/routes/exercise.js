const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

const {
  addExercise,
  getExercises,
  getExercise,
  updateExercise,
  deleteExercise,
} = require("../controllers/exerciseController");

// Admin Only
router.post("/add", auth, admin, addExercise);
router.put("/update/:id", auth, admin, updateExercise);
router.delete("/delete/:id", auth, admin, deleteExercise);

// Logged-in Users
router.get("/all", auth, getExercises);
router.get("/:id", auth, getExercise);

module.exports = router;