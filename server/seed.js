require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Product = require("./models/Product");
const Order = require("./models/Order");

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to MongoDB");

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});
    console.log("Cleared existing data");

    // Create admin user
    const admin = await User.create({
      name: "Admin",
      email: "admin@shop.com",
      password: "admin123",
      isAdmin: true,
    });
    console.log("Admin created: admin@shop.com / admin123");

    // Create regular user
    const user = await User.create({
      name: "John Doe",
      email: "john@example.com",
      password: "password123",
    });
    console.log("User created: john@example.com / password123");

    // Create products
    const products = await Product.insertMany([
      {
        name: "Wireless Headphones",
        description: "Premium noise-cancelling wireless headphones with 30-hour battery life.",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
        category: "Electronics",
        stock: 25,
      },
      {
        name: "Running Shoes",
        description: "Lightweight and comfortable running shoes for daily workouts.",
        price: 59.99,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
        category: "Sports",
        stock: 40,
      },
      {
        name: "Leather Wallet",
        description: "Genuine leather bifold wallet with RFID protection.",
        price: 34.99,
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400",
        category: "Accessories",
        stock: 60,
      },
      {
        name: "Smart Watch",
        description: "Fitness tracker with heart rate monitor, GPS, and 7-day battery.",
        price: 199.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
        category: "Electronics",
        stock: 15,
      },
      {
        name: "Backpack",
        description: "Water-resistant 30L backpack with laptop compartment.",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
        category: "Accessories",
        stock: 35,
      },
      {
        name: "Coffee Maker",
        description: "Programmable 12-cup drip coffee maker with thermal carafe.",
        price: 44.99,
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400",
        category: "Home",
        stock: 20,
      },
    ]);
    console.log(`Inserted ${products.length} products`);

    console.log("\n--- Seed complete ---");
    console.log("Admin login:  admin@shop.com / admin123");
    console.log("User login:   john@example.com / password123");

    process.exit(0);
  } catch (err) {
    console.error("Seed failed:", err.message);
    process.exit(1);
  }
};

seed();
