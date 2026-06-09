// Load environment variables from config/.env into process.env
require("dotenv").config({ path: "./config/.env" });

// Import express to create the server
const express = require("express");

// Import mongoose to connect to MongoDB
const mongoose = require("mongoose");

// Import the User model we defined in models/User.js
const User = require("./models/User");

// Initialize the express application
const app = express();

// Middleware: parse incoming JSON request bodies
app.use(express.json());

// Read port and MongoDB URI from environment variables
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

// ─────────────────────────────────────────────
// CONNECT TO MONGODB
// ─────────────────────────────────────────────
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB successfully");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
  });

// ─────────────────────────────────────────────
// ROUTE 1 — GET: Return all users
// ─────────────────────────────────────────────
app.get("/users", async (req, res) => {
  try {
    // Use mongoose's find() to retrieve all user documents
    const users = await User.find();

    // Send the list of users as a JSON response
    res.status(200).json(users);
  } catch (err) {
    // If something goes wrong, send a 500 server error
    res.status(500).json({ error: err.message });
  }
});

// ─────────────────────────────────────────────
// ROUTE 2 — POST: Add a new user to the database
// ─────────────────────────────────────────────
app.post("/users", async (req, res) => {
  try {
    // Extract user data from the request body
    const { name, email, age } = req.body;

    // Create a new User document using the User model
    const newUser = new User({ name, email, age });

    // Save the new user to the database
    const savedUser = await newUser.save();

    // Respond with the saved user and a 201 Created status
    res.status(201).json(savedUser);
  } catch (err) {
    // Handle validation errors or duplicates
    res.status(400).json({ error: err.message });
  }
});

// ─────────────────────────────────────────────
// ROUTE 3 — PUT: Edit a user by ID
// ─────────────────────────────────────────────
app.put("/users/:id", async (req, res) => {
  try {
    // Get the user ID from the URL parameter
    const { id } = req.params;

    // Get the updated fields from the request body
    const updatedData = req.body;

    // Find the user by ID and update their document
    // { new: true } returns the updated document instead of the old one
    // { runValidators: true } ensures schema rules still apply
    const updatedUser = await User.findByIdAndUpdate(id, updatedData, {
      new: true,
      runValidators: true,
    });

    // If no user was found with that ID, return 404
    if (!updatedUser) {
      return res.status(404).json({ error: "User not found" });
    }

    // Return the updated user
    res.status(200).json(updatedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ─────────────────────────────────────────────
// ROUTE 4 — DELETE: Remove a user by ID
// ─────────────────────────────────────────────
app.delete("/users/:id", async (req, res) => {
  try {
    // Get the user ID from the URL parameter
    const { id } = req.params;

    // Find and delete the user document by ID
    const deletedUser = await User.findByIdAndDelete(id);

    // If no user was found, return 404
    if (!deletedUser) {
      return res.status(404).json({ error: "User not found" });
    }

    // Confirm the deletion with a success message
    res.status(200).json({ message: "User deleted successfully", deletedUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─────────────────────────────────────────────
// START THE SERVER
// ─────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});