const FoodItem = require("../models/FoodItem");

exports.addFoodItem = async (req, res) => {
  try {
    const food = await FoodItem.create(req.body);
    res.status(201).json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMenuByRestaurant = async (req, res) => {
  const menu = await FoodItem.find({
    restaurant: req.params.restaurantId
  });
  res.json(menu);
};
