const mongoose = require("mongoose");

let isConnected = false;

const connectDB = async () => {
  try {
    // Skip connection if already connected
    if (isConnected) {
      return;
    }

    const mongoURI = process.env.MONGO_URI;
    
    if (!mongoURI) {
      console.log("⚠️  MONGO_URI not found. Running in offline mode.");
      console.log("📝 To enable database: Set MONGO_URI in .env file");
      isConnected = false;
      return;
    }

    // Enhanced connection options for MongoDB Atlas
    const connectOptions = {
      socketTimeoutMS: 45000,
      connectTimeoutMS: 30000,
      serverSelectionTimeoutMS: 30000,
      retryWrites: true,
      retryReads: true,
      ssl: true,
      tlsAllowInvalidCertificates: false,
      tlsAllowInvalidHostnames: false,
      family: 4, // Force IPv4
      authSource: "admin"
    };

    await mongoose.connect(mongoURI, connectOptions);

    isConnected = true;
    console.log("✅ MongoDB Connected Successfully");
  } catch (error) {
    isConnected = false;
    
    // Better error messaging for MongoDB Atlas issues
    if (error.message.includes("Could not connect")) {
      console.log("⚠️  MongoDB Connection Failed - Cannot reach server");
      console.log("📝 Check MongoDB Atlas IP Whitelist:");
      console.log("   1. Go to Network Access in MongoDB Atlas");
      console.log("   2. Add your IP or 0.0.0.0/0 for testing");
      console.log("   3. Wait 5 minutes for changes to apply");
    } else if (error.message.includes("authentication failed")) {
      console.log("⚠️  MongoDB Connection Failed - Authentication Error");
      console.log("📝 Check your MongoDB Atlas credentials:");
      console.log("   1. Verify username matches in connection string");
      console.log("   2. Verify password is correct (not URL encoded)");
      console.log("   3. Make sure user role is 'Editor' or higher");
    } else if (error.message.includes("ssl") || error.message.includes("tls")) {
      console.log("⚠️  MongoDB Connection Failed - SSL/TLS Error");
      console.log("📝 Update your MongoDB connection string");
      console.log("   1. Go to MongoDB Atlas → Databases → Connect");
      console.log("   2. Copy connection string from 'Drivers'");
      console.log("   3. Add ?authSource=admin to the end");
    } else if (error.message.includes("unescaped") || error.message.includes("Password")) {
      console.log("⚠️  MongoDB Connection Failed - Password Contains Special Characters");
      console.log("📝 Your password needs URL-encoding:");
      console.log("   Common characters to encode:");
      console.log("   @ becomes %40   # becomes %23   ! becomes %21");
      console.log("   $ becomes %24   % becomes %25   & becomes %26");
      console.log("   See PASSWORD_ENCODING.md for complete list");
      console.log("   Example: Pass@word#123 becomes Pass%40word%23123");
    } else {
      console.log("⚠️  MongoDB Connection Failed:", error.message);
    }
    
    console.log("📝 The app will run with mock data.");
    console.log("💡 See MONGODB_ATLAS_SETUP.md for help");
    // Don't throw error - allow server to run without DB
  }
};

// Reconnect if disconnected
mongoose.connection.on("disconnected", () => {
  isConnected = false;
  console.log("⚠️  MongoDB disconnected");
});

mongoose.connection.on("connected", () => {
  isConnected = true;
  console.log("✅ MongoDB connected");
});

module.exports = { connectDB, isConnected: () => isConnected };