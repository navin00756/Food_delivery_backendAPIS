const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");
const ctrl = require("../controllers/food.controller");

router.post("/", auth, role("vendor"), ctrl.addFoodItem);
router.get("/:restaurantId", ctrl.getMenuByRestaurant);

module.exports = router;
