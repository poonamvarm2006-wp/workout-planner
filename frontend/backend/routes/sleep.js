const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
  addSleep,
  getSleep,
} = require("../controllers/sleepController");

router.post("/add", auth, addSleep);

router.get("/", auth, getSleep);

module.exports = router;