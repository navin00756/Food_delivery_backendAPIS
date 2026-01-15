const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const ctrl = require("../controllers/payment.controller");

router.post("/create-order/:orderId", auth, ctrl.createPaymentOrder);
router.post("/verify", auth, ctrl.verifyPayment);
console.log("✅ payment routes loaded");


module.exports = router;
