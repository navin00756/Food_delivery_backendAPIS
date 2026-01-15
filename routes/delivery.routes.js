const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");
const ctrl = require("../controllers/delivery.controller");

router.get("/orders", auth, role("delivery"), ctrl.getAssignedOrders);
router.post("/update-status", auth, role("delivery"), ctrl.updateOrderStatus);

module.exports = router;
