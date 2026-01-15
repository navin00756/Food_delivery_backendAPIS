const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");
const ctrl = require("../controllers/restaurant.controller");

router.post("/", auth, role("vendor"), ctrl.createRestaurant);
router.get("/", ctrl.getAllRestaurants);

module.exports = router;
