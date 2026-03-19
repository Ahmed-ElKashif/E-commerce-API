const mongoose = require("mongoose");

const couponSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: [true, "Coupon code is required"],
      unique: true, // Prevents admins from creating duplicate codes
      trim: true,
      uppercase: true, // Automatically converts "save10" to "SAVE10" before saving
    },
    type: {
      type: String,
      enum: ["percentage", "fixed"],
      default: "percentage",
    },
    value: {
      type: Number,
      required: [true, "Coupon value is required"],
      min: [1, "Coupon value must be at least 1"],
    },
    minCartValue: {
      type: Number,
      default: 0,
    },
    maxDiscount: {
      type: Number,
      // Optional: Only strictly needed if the type is "percentage"
    },
    usageLimit: {
      type: Number,
      required: [true, "Usage limit is required"],
      min: [1, "Usage limit must be at least 1"],
    },
    usedCount: {
      type: Number,
      default: 0,
    },
    expiresAt: {
      type: Date,
      required: [true, "Expiration date is required"],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }, // Automatically adds createdAt and updatedAt fields
);

module.exports = mongoose.model("Coupon", couponSchema);
