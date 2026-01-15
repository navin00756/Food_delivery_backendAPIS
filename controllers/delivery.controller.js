const Order = require("../models/Order");

exports.getAssignedOrders = async (req, res) => {
  try {
    const orders = await Order.find({ deliveryPartner: req.user.id })
      .populate("restaurant", "name address")
      .populate("items.food", "name price")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;

    // ✅ delivery can update only these two statuses
    const allowed = ["OUT_FOR_DELIVERY", "DELIVERED"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status update" });
    }

    const order = await Order.findOne({
      _id: orderId,
      deliveryPartner: req.user.id
    });

    if (!order) {
      return res.status(404).json({ message: "Order not found / not assigned to you" });
    }

    order.status = status;
    await order.save();

    res.json({ message: "Order status updated", order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
