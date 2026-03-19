const mongoose = require("mongoose");

// We define the sub-schema for the items array first to keep things clean
const cartItemSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product", // This must match the exact name of your Product model
      required: [true, "Product ID is required"],
    },
    quantity: {
      type: Number,
      required: [true, "Quantity is required"],
      min: [1, "Quantity cannot be less than 1"],
    },
    priceAtTime: {
      type: Number,
      required: true,
    },
    subtotal: {
      type: Number,
      required: true,
    },
  },
  { _id: false }, // Prevents Mongoose from giving every item its own separate _id
);

// The main Cart Schema
const cartSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // This must match the exact name of your User model
      required: [true, "Cart must belong to a user"],
    },
    items: [cartItemSchema],
    totalPrice: {
      type: Number,
      default: 0,
    },
    coupon: {
      type: String,
      default: null,
    },
    discount: {
      type: Number,
      default: 0,
    },
    totalAfterDiscount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }, // Automatically adds createdAt and updatedAt
);

module.exports = mongoose.model("Cart", cartSchema);
