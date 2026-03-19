const mongoose = require("mongoose");

// We define the sub-schema for the items array first
const orderItemSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product", // Must match your friend's Product model name!
      required: [true, "Product ID is required"],
    },
    quantity: {
      type: Number,
      required: [true, "Quantity is required"],
      min: [1, "Quantity cannot be less than 1"],
    },
    priceAtTime: {
      type: Number,
      required: [true, "Price at time of purchase is required"],
    },
    subtotal: {
      type: Number,
      required: [true, "Subtotal is required"],
    },
  },
  { _id: false }, // Keeps the array clean without generating extra _ids for each item
);

// The Main Order Schema
const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Order must belong to a user"],
    },
    cartItems: [orderItemSchema], // Embed the items directly into the order
    shippingAddress: {
      city: { type: String, required: [true, "City is required"] },
      street: { type: String, required: [true, "Street is required"] },
      phone: { type: String, required: [true, "Phone number is required"] },
    },
    paymentMethod: {
      type: String,
      enum: ["CashOnDelivery", "CreditCard"],
      default: "CashOnDelivery",
    },
    shippingPrice: {
      type: Number,
      default: 50, // Standard shipping cost
    },
    totalOrderPrice: {
      type: Number,
      required: [true, "Total order price is required"],
    },
    appliedCoupon: {
      type: String,
      default: null, // Null if no coupon was used
    },
    status: {
      type: String,
      enum: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"],
      default: "Pending",
    },
  },
  { timestamps: true }, // Automatically creates 'createdAt' and 'updatedAt'
);

module.exports = mongoose.model("Order", orderSchema);
