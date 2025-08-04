const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const authRoutes = require("./routes/authRoutes");
const skillRoutes = require("./routes/skillRoutes");
const goalRoutes = require("./routes/goalRoutes");
const resourceRoutes = require("./routes/resourceRoutes");
const authMiddleware = require("./middlewares/authMiddleware");

const app = express();
dotenv.config();
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/skills", authMiddleware, skillRoutes);
app.use("/api/goals", authMiddleware, goalRoutes);
app.use("/api/resources", authMiddleware, resourceRoutes);

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    app.listen(process.env.PORT || 5000, () => console.log("Server started"));
  })
  .catch((err) => console.log(err));
