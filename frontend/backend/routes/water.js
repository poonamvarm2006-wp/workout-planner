const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
  addWater,
  getWater,
} = require("../controllers/waterController");

router.post("/add", auth, addWater);

router.get("/", auth, getWater);

module.exports = router;