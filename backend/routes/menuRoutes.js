const express = require("express");
const router = express.Router();

const {
  addMenuItem,
  getMenu,
  deleteMenuItem
} = require("../controllers/menuController");

router.post("/add", addMenuItem);
router.get("/", getMenu);
router.delete("/:id", deleteMenuItem);

module.exports = router;