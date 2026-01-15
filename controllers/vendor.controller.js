const Order = require("../models/Order");
const Restaurant = require("../models/Restaurant");

// ✅ Vendor can see all orders for his restaurant(s)
exports.getRestaurantOrders = async (req, res) => {
  try {
    // Find restaurants owned by vendor
    const restaurants = await Restaurant.find({ owner: req.user.id }).select("_id");

    if (!restaurants.length) {
      return res.json([]);
    }

    const restaurantIds = restaurants.map(r => r._id);

    const orders = await Order.find({ restaurant: { $in: restaurantIds } })
      .populate("user", "name email")
      .populate("restaurant", "name address")
      .populate("items.food", "name price")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Vendor updates order status (CONFIRMED, PREPARING)
exports.updateOrderStatusVendor = async (req, res) => {
  try {
    const { orderId, status } = req.body;

    // Vendor allowed only these updates
    const allowed = ["CONFIRMED", "PREPARING"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status update by vendor" });
    }

    // Find restaurants of this vendor
    const restaurants = await Restaurant.find({ owner: req.user.id }).select("_id");
    const restaurantIds = restaurants.map(r => r._id.toString());

    // Find order
    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    // Security check: vendor can update only their restaurant orders
    if (!restaurantIds.includes(order.restaurant.toString())) {
      return res.status(403).json({ message: "Access denied (Not your restaurant order)" });
    }

    order.status = status;
    await order.save();

    res.json({ message: "Order status updated by vendor", order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
