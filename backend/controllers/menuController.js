const Menu = require("../models/Menu");
const { isConnected } = require("../config/db");
const { mockMenuItems } = require("../services/mockData");

let offlineMenu = [...mockMenuItems];

/* Get All Menu Items (with optional search, category, isVeg filters) */
exports.getMenu = async (req, res) => {
  try {
    const { category, search, isVeg, availableOnly } = req.query;
    let menu;

    if (isConnected()) {
      const query = {};
      if (category && category !== "All") query.category = category;
      if (isVeg === "true") query.isVeg = true;
      if (isVeg === "false") query.isVeg = false;
      if (availableOnly === "true") query.available = true;
      if (search) {
        query.$or = [
          { foodName: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } },
          { category: { $regex: search, $options: "i" } }
        ];
      }
      menu = await Menu.find(query).sort({ createdAt: -1 });
    } else {
      menu = [...offlineMenu];
      if (category && category !== "All") {
        menu = menu.filter((item) => item.category.toLowerCase() === category.toLowerCase());
      }
      if (isVeg === "true") {
        menu = menu.filter((item) => item.isVeg === true);
      }
      if (isVeg === "false") {
        menu = menu.filter((item) => item.isVeg === false);
      }
      if (availableOnly === "true") {
        menu = menu.filter((item) => item.available !== false);
      }
      if (search) {
        const q = search.toLowerCase();
        menu = menu.filter(
          (item) =>
            item.foodName.toLowerCase().includes(q) ||
            (item.description || "").toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q)
        );
      }
    }

    res.status(200).json(menu);
  } catch (error) {
    res.status(500).json({
      message: error.message || "Failed to fetch menu"
    });
  }
};

/* Add Food Item (Admin) */
exports.addMenuItem = async (req, res) => {
  try {
    const { foodName, description, price, category, image, isVeg, prepTime, rating, available } = req.body;

    if (!foodName || price === undefined || !category) {
      return res.status(400).json({
        message: "Please provide foodName, price, and category"
      });
    }

    const numericPrice = Number(price);
    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      return res.status(400).json({ message: "Price must be a valid non-negative number" });
    }

    const payload = {
      foodName: foodName.trim(),
      description: description || "",
      price: numericPrice,
      category: category.trim(),
      image:
        image ||
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80",
      isVeg: isVeg !== undefined ? Boolean(isVeg) : true,
      prepTime: prepTime || "20 min",
      rating: rating !== undefined ? Number(rating) : 4.6,
      available: available !== undefined ? Boolean(available) : true
    };

    let item;
    if (isConnected()) {
      item = await Menu.create(payload);
    } else {
      item = { _id: Date.now().toString(), ...payload };
      offlineMenu.unshift(item);
    }

    res.status(201).json({
      message: "Menu item added",
      item
    });
  } catch (error) {
    res.status(500).json({
      message: error.message || "Failed to add menu item"
    });
  }
};

/* Update Food Item (Admin) */
exports.updateMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = { ...req.body };

    if (updates.price !== undefined) {
      const numericPrice = Number(updates.price);
      if (Number.isNaN(numericPrice) || numericPrice < 0) {
        return res.status(400).json({ message: "Price must be a valid non-negative number" });
      }
      updates.price = numericPrice;
    }

    let item;
    if (isConnected()) {
      item = await Menu.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
      if (!item) {
        return res.status(404).json({ message: "Menu item not found" });
      }
    } else {
      const index = offlineMenu.findIndex((m) => m._id.toString() === id);
      if (index === -1) {
        return res.status(404).json({ message: "Menu item not found" });
      }
      offlineMenu[index] = { ...offlineMenu[index], ...updates };
      item = offlineMenu[index];
    }

    res.status(200).json({
      message: "Menu item updated",
      item
    });
  } catch (error) {
    res.status(500).json({
      message: error.message || "Failed to update menu item"
    });
  }
};

/* Delete Food Item (Admin) */
exports.deleteMenuItem = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "Menu item ID is required" });
    }

    if (isConnected()) {
      const deleted = await Menu.findByIdAndDelete(id);
      if (!deleted) {
        return res.status(404).json({ message: "Menu item not found" });
      }
    } else {
      const prevLen = offlineMenu.length;
      offlineMenu = offlineMenu.filter((item) => item._id.toString() !== id);
      if (offlineMenu.length === prevLen) {
        return res.status(404).json({ message: "Menu item not found" });
      }
    }

    res.status(200).json({ message: "Menu item deleted" });
  } catch (error) {
    res.status(500).json({
      message: error.message || "Failed to delete menu item"
    });
  }
};
