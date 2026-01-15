const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");
const ctrl = require("../controllers/order.controller");

router.post("/", auth, ctrl.placeOrder);
router.get("/my", auth, ctrl.getMyOrders);

// ✅ PHASE 4
router.post("/assign-delivery", auth, role("admin"), ctrl.assignDeliveryPartner);

module.exports = router;
