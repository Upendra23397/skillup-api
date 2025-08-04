const router = require("express").Router();
const { addSkill, getSkills, updateSkill, deleteSkill } = require("../controllers/skillController");

router.post("/", addSkill);
router.get("/", getSkills);
router.patch("/:id", updateSkill);
router.delete("/:id", deleteSkill);

module.exports = router;
