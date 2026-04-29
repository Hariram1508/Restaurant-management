const Menu = require("../models/Menu");

/* Add Food Item */
exports.addMenuItem = async (req, res) => {
  try {
    const { foodName, price, category, image } = req.body;

    const newItem = await Menu.create({
      foodName,
      price,
      category,
      image
    });

    res.status(201).json({
      message: "Menu Item Added Successfully",
      newItem
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

/* Get All Menu Items */
exports.getMenuItems = async (req, res) => {
  try {
    const items = await Menu.find();

    res.status(200).json(items);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};