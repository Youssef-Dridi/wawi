/************************************
 * REST API with Express & Mongoose
 ************************************/

const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

// Import User Model
const User = require("./models/User");

// Initialize express app
const app = express();

// Middleware to parse JSON
app.use(express.json());

/************************************
 * Connect to MongoDB
 ************************************/
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB error:", err));

/************************************
 * ROUTES
 ************************************/

/**
 * GET - Return all users
 */
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * POST - Add a new user
 */
app.post("/users", async (req, res) => {
  try {
    const newUser = new User(req.body);
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/**
 * PUT - Edit a user by ID
 */
app.put("/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // return updated document
    );
    res.status(200).json(updatedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/**
 * DELETE - Remove a user by ID
 */
app.delete("/users/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/************************************
 * Start Server
 ************************************/
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
