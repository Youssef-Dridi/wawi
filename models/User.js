/************************************
 * User Model (Mongoose Schema)
 ************************************/

const mongoose = require("mongoose");

// Define User Schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // name is mandatory
  },
  email: {
    type: String,
    required: true,
    unique: true, // email must be unique
  },
  age: {
    type: Number,
  },
}, { timestamps: true }); // auto createdAt & updatedAt

// Export User Model
module.exports = mongoose.model("User", userSchema);
