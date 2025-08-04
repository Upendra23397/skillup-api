const Resource = require("../models/Resource");

exports.addResource = async (req, res) => {
  const resource = await Resource.create(req.body);
  res.status(201).json(resource);
};

exports.getResources = async (req, res) => {
  const resources = await Resource.find({ skillId: req.params.skillId });
  res.json(resources);
};
