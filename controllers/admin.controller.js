const User = require("../models/User");

exports.getDeliveryPartners = async (req, res) => {
  try {
    const users = await User.find({ role: "delivery" })
      .select("_id name email role")
      .sort({ createdAt: -1 });

    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
