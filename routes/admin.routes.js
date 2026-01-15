const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");
const ctrl = require("../controllers/admin.controller");

router.get("/delivery-partners", auth, role("admin"), ctrl.getDeliveryPartners);

module.exports = router;