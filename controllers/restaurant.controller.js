const Restaurant = require("../models/Restaurant");

exports.createRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.create({
      name: req.body.name,
      description: req.body.description,
      address: req.body.address,
      owner: req.user.id
    });

    res.status(201).json(restaurant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllRestaurants = async (req, res) => {
  const restaurants = await Restaurant.find().populate("owner", "name email");
  res.json(restaurants);
};
