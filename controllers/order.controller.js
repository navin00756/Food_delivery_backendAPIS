   const Cart = require("../models/Cart");
const Order = require("../models/Order");
const User = require("../models/User");


exports.placeOrder = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id })
      .populate({
        path: "items.food",
        model: "FoodItem"
      });

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // 🔥 IMPORTANT SAFETY CHECK
    const invalidItem = cart.items.find(item => !item.food);
    if (invalidItem) {
      return res.status(400).json({
        message: "Some food items were removed or are invalid"
      });
    }

    const total = cart.items.reduce(
      (sum, i) => sum + i.food.price * i.quantity,
      0
    );

    const order = await Order.create({
      user: req.user.id,
      restaurant: cart.items[0].food.restaurant,
      items: cart.items,
      totalAmount: total
    });

    await Cart.findOneAndDelete({ user: req.user.id });

    res.status(201).json(order);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

    exports.getMyOrders = async (req, res) => {
    const orders = await Order.find({ user: req.user.id })
        .populate("items.food restaurant");

    res.json(orders);
    };


    exports.assignDeliveryPartner = async (req, res) => {
  try {
    const { orderId, deliveryPartnerId } = req.body;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    const deliveryBoy = await User.findById(deliveryPartnerId);
    if (!deliveryBoy) return res.status(404).json({ message: "Delivery user not found" });

    if (deliveryBoy.role !== "delivery") {
      return res.status(400).json({ message: "Selected user is not a delivery partner" });
    }

    order.deliveryPartner = deliveryPartnerId;
    order.status = "OUT_FOR_DELIVERY"; // ✅ once assigned
    await order.save();

    res.json({ message: "Delivery partner assigned", order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
