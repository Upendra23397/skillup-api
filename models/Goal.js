const mongoose = require("mongoose");

const goalSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  weeklyHours: Number,
  completedHours: Number,
});

module.exports = mongoose.model("Goal", goalSchema);
