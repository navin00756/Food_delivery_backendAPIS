const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const ctrl = require("../controllers/cart.controller");

router.post("/add", auth, ctrl.addToCart);
router.get("/", auth, ctrl.getCart);
router.delete("/clear", auth, ctrl.clearCart);

module.exports = router