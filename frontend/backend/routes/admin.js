const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

const {
  getDashboard,
  getUsers,
  deleteUser,
} = require("../controllers/adminController");

router.get("/dashboard", auth, admin, getDashboard);

router.get("/users", auth, admin, getUsers);

router.delete("/user/:id", auth, admin, deleteUser);

module.exports = router;