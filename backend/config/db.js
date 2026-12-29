const mongoose = require("mongoose");

let isConnected = false;

const connectDB = async () => {
  try {
    if (isConnected) {
      return;
    }

    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
      console.log("⚠️  MONGO_URI not found. Running in offline mock mode.");
      isConnected = false;
      return;
    }

    const isAtlas = mongoURI.startsWith("mongodb+srv://");

    const connectOptions = {
      socketTimeoutMS: 45000,
      connectTimeoutMS: 15000,
      serverSelectionTimeoutMS: 10000,
      retryWrites: true,
      retryReads: true,
      ...(isAtlas ? { ssl: true, authSource: "admin", family: 4 } : {})
    };

    await mongoose.connect(mongoURI, connectOptions);

    isConnected = true;
    console.log("✅ MongoDB Connected Successfully");
  } catch (error) {
    isConnected = false;
    console.log("⚠️  MongoDB Connection Failed:", error.message);
    console.log("📝 Continuing in offline mock mode.");
  }
};

mongoose.connection.on("disconnected", () => {
  isConnected = false;
});

mongoose.connection.on("connected", () => {
  isConnected = true;
});

module.exports = { connectDB, isConnected: () => isConnected };
