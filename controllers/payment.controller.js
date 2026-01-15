const crypto = require("crypto");
const Order = require("../models/Order");

exports.createPaymentOrder = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    const demoGatewayOrderId = "demo_order_" + Date.now();

    order.payment = {
      mode: "DEMO",
      orderId: demoGatewayOrderId,
      status: "PENDING"
    };

    await order.save();

    res.json({
      message: "Demo payment order created",
      orderId: order._id,
      amount: order.totalAmount,
      currency: "INR",
      gatewayOrderId: demoGatewayOrderId
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.verifyPayment = async (req, res) => {
  try {
    const { orderId, paymentStatus } = req.body;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (!order.payment?.orderId) {
      return res.status(400).json({ message: "Payment order not created" });
    }

    const paymentId = "demo_pay_" + Date.now();

    const signature = crypto
      .createHash("sha256")
      .update(order.payment.orderId + "|" + paymentId)
      .digest("hex");

    if (paymentStatus === "FAILED") {
      order.payment.status = "FAILED";
      await order.save();
      return res.status(400).json({ message: "Payment Failed", order });
    }

    order.payment.paymentId = paymentId;
    order.payment.signature = signature;
    order.payment.status = "PAID";
    order.payment.paidAt = new Date();

    await order.save();

    res.json({
      message: "Payment Successful ✅",
      order
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
