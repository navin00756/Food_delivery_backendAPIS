const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes"); // ✅ ADD THIS

const app = express();

app.use(cors());
app.use(express.json());

// ✅ CONNECT ROUTES
app.use("/api/auth", authRoutes);

const restaurantRoutes = require("./routes/restaurant.routes");
const foodRoutes = require("./routes/food.routes");

app.use("/api/restaurants", restaurantRoutes);
app.use("/api/foods", foodRoutes);


const cartRoutes = require("./routes/cart.routes");
const orderRoutes = require("./routes/order.routes");

app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);

const deliveryRoutes = require("./routes/delivery.routes");
app.use("/api/delivery", deliveryRoutes);


const vendorRoutes = require("./routes/vendor.routes");
app.use("/api/vendor", vendorRoutes);


const paymentRoutes = require("./routes/payment.routes");
app.use("/api/payment", paymentRoutes);


const adminRoutes = require("./routes/admin.routes");
app.use("/api/admin", adminRoutes);




app.get("/", (req, res) => {
  res.send("Food Delivery API Running 🚀");
});

module.exports = app;
