const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  description: String,

  address: String,

  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  isOpen: {
    type: Boolean,
    default: true
  }

}, { timestamps: true });

module.exports = mongoose.model("Restaurant", restaurantSchema);
