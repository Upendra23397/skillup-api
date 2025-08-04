const router = require("express").Router();
const { setGoal, getGoals, updateGoal } = require("../controllers/goalController");

router.post("/", setGoal);
router.get("/", getGoals);
router.patch("/:id", updateGoal);

module.exports = router;
