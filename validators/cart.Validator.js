const { body, param } = require("express-validator");

exports.getCartValidation = [
  param("cartId").notEmpty().withMessage("cartId is required"),
];

exports.addItemValidation = [
  body("productId").notEmpty(),
  body("quantity").isInt({ min: 1 }),
  body("priceAtTime").isFloat({ min: 0 }),
];

exports.updateItemValidation = [
  body("quantity")
    .notEmpty()
    .withMessage("quantity is required")
    .isInt({ min: 1 })
    .withMessage("quantity must be >= 1"),
];

exports.removeItemValidation = [
  param("cartId").notEmpty().withMessage("cartId is required"),

  param("productId").notEmpty().withMessage("productId is required"),
];

exports.clearCartValidation = [
  param("cartId").notEmpty().withMessage("cartId is required"),
];

exports.applyCouponValidation = [
  // 1. Validate the cartId in the URL
  param("cartId").notEmpty().withMessage("cartId is required in the URL"),

  // 2. Validate the coupon code in the request body
  body("code")
    .notEmpty()
    .withMessage("Coupon code is required")
    .isString()
    .withMessage("Coupon code must be a string")
    .trim()
    .toUpperCase(),
];

exports.removeCouponValidation = [
  param("cartId").notEmpty().withMessage("cartId is required in the URL"),
];
