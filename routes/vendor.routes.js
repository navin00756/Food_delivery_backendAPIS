const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");
const ctrl = require("../controllers/vendor.controller");

// Vendor dashboard - orders
router.get("/orders", auth, role("vendor"), ctrl.getRestaurantOrders);

// Vendor updates order status
router.post("/update-status", auth, role("vendor"), ctrl.updateOrderStatusVendor);

module.exports = router;
