const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  name: String,
  progress: Number,
});

module.exports = mongoose.model("Skill", skillSchema);
