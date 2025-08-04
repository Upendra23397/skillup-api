const Goal = require("../models/Goal");

exports.setGoal = async (req, res) => {
  const goal = await Goal.create({ ...req.body, userId: req.user.id });
  res.status(201).json(goal);
};

exports.getGoals = async (req, res) => {
  const goals = await Goal.find({ userId: req.user.id });
  res.json(goals);
};

exports.updateGoal = async (req, res) => {
  const updated = await Goal.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    req.body,
    { new: true }
  );
  res.json(updated);
};
