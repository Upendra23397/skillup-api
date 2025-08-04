const Skill = require("../models/Skill");

exports.addSkill = async (req, res) => {
  const skill = await Skill.create({ ...req.body, userId: req.user.id });
  res.status(201).json(skill);
};

exports.getSkills = async (req, res) => {
  const skills = await Skill.find({ userId: req.user.id });
  res.json(skills);
};

exports.updateSkill = async (req, res) => {
  const updated = await Skill.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    req.body,
    { new: true }
  );
  res.json(updated);
};

exports.deleteSkill = async (req, res) => {
  await Skill.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
  res.json({ message: "Skill deleted" });
};
