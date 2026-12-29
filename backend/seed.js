const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const User = require("./models/User");
const Menu = require("./models/Menu");
const { mockUsers, mockMenuItems } = require("./services/mockData");

dotenv.config();

const seed = async () => {
  const mongoURI = process.env.MONGO_URI;

  if (!mongoURI) {
    console.error("❌ MONGO_URI is not set in backend/.env");
    process.exit(1);
  }

  try {
    const isAtlas = mongoURI.startsWith("mongodb+srv://");
    await mongoose.connect(mongoURI, {
      ...(isAtlas ? { ssl: true, authSource: "admin", family: 4 } : {})
    });
    console.log("✅ Connected to MongoDB");

    // Seed Users (upsert by email)
    for (const u of mockUsers) {
      const existing = await User.findOne({ email: u.email });
      if (!existing) {
        const hashedPassword = await bcrypt.hash(u.passwordPlain, 10);
        await User.create({
          name: u.name,
          email: u.email,
          password: hashedPassword,
          phone: u.phone || "",
          role: u.role || "customer"
        });
        console.log(`👤 Created user: ${u.email} (${u.role})`);
      } else {
        console.log(`ℹ️  User already exists: ${u.email}`);
      }
    }

    // Seed Menu Items (upsert by foodName)
    let added = 0;
    for (const item of mockMenuItems) {
      const existing = await Menu.findOne({ foodName: item.foodName });
      if (!existing) {
        const { _id, ...data } = item;
        await Menu.create(data);
        added += 1;
      }
    }
    console.log(`🍽️  Menu seed complete (${added} new dishes added)`);

    await mongoose.disconnect();
    console.log("✅ Done!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed failed:", error.message);
    process.exit(1);
  }
};

seed();
