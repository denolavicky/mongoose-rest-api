// Import mongoose to define the schema and model
const mongoose = require("mongoose");

// Define the structure of a User document in MongoDB
const userSchema = new mongoose.Schema(
  {
    // User's full name — required field
    name: {
      type: String,
      required: true,
    },

    // User's email address — required and must be unique
    email: {
      type: String,
      required: true,
      unique: true,
    },

    // User's age — optional field
    age: {
      type: Number,
    },
  },
  {
    // Automatically adds createdAt and updatedAt timestamps
    timestamps: true,
  }
);

// Export the model so it can be used in server.js
module.exports = mongoose.model("User", userSchema);