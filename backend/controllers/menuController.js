const Menu = require("../models/Menu");
const { isConnected } = require("../config/db");
const { mockMenuItems } = require("../services/mockData");

let menuItems = [...mockMenuItems]; // Initialize with mock data

/* Add Food Item */
exports.addMenuItem = async (req, res) => {
  try {
    const { foodName, price, category, image } = req.body;

    // Validation
    if (!foodName || !price || !category) {
      return res.status(400).json({
        message: "Please provide foodName, price, and category"
      });
    }

    let item;
    if (isConnected()) {
      item = await Menu.create(req.body);
    } else {
      // Add to mock data
      item = {
        _id: Date.now().toString(),
        foodName,
        price,
        category,
        image: image || "https://via.placeholder.com/250x200?text=" + foodName,
        available: true
      };
      menuItems.push(item);
    }

    res.status(201).json({
      message: "✅ Menu Item Added",
      item
    });
  } catch (error) {
    res.status(500).json({
      message: error.message || "Failed to add menu item"
    });
  }
};

/* Get All Menu Items */
exports.getMenu = async (req, res) => {
  try {
    let menu;
    if (isConnected()) {
      menu = await Menu.find();
    } else {
      menu = menuItems;
    }

    res.status(200).json(menu);
  } catch (error) {
    res.status(500).json({
      message: error.message || "Failed to fetch menu"
    });
  }
};

/* Delete Item */
exports.deleteMenuItem = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        message: "Menu item ID is required"
      });
    }

    if (isConnected()) {
      await Menu.findByIdAndDelete(id);
    } else {
      // Remove from mock data
      menuItems = menuItems.filter(item => item._id.toString() !== id);
    }

    res.json({
      message: "✅ Item Deleted"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message || "Failed to delete menu item"
    });
  }
};