const router = require("express").Router();
const { addResource, getResources } = require("../controllers/resourceController");

router.post("/", addResource);
router.get("/:skillId", getResources);

module.exports = router;
