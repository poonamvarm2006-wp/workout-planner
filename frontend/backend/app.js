const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

//Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/exercise", require("./routes/exercise"));
app.use("/api/plan", require("./routes/plan"));
app.use("/api/bmi", require("./routes/bmi"));
app.use("/api/history", require("./routes/history"));
app.use("/api/water", require("./routes/water"));
app.use("/api/sleep", require("./routes/sleep"));
app.use("/api/calories", require("./routes/calories"));
app.use("/api/diet", require("./routes/diet"));
app.use("/api/dashboard", require("./routes/dashboard"));
app.use("/api/admin", require("./routes/admin"));

//Test Route
app.get("/", (req, res) => {
  res.send("Workout Planner Backend Running...");
});

module.exports = app;