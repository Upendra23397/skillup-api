const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema({
  skillId: { type: mongoose.Schema.Types.ObjectId, ref: "Skill" },
  title: String,
  url: String,
});

module.exports = mongoose.model("Resource", resourceSchema);
