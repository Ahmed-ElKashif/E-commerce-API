const { body, param } = require("express-validator");

exports.createOrderValidator = [
  param("cartId").notEmpty().withMessage("Cart ID is required"),
  body("shippingAddress")
    .isObject()
    .withMessage("Shipping address is required"),
  body("shippingAddress.city").notEmpty().withMessage("City is required"),
  body("shippingAddress.phone").notEmpty().withMessage("Phone is required"),
  body("paymentMethod")
    .optional()
    .isIn(["CashOnDelivery", "CreditCard"])
    .withMessage("Invalid payment method"),
];

exports.getUserOrdersValidator = [
  param("userId").notEmpty().withMessage("User ID is required in the URL"),
];

exports.getOrderByIdValidator = [
  param("id").notEmpty().withMessage("Order ID is required in the URL"),
];
exports.updateOrderStatusValidator = [
  param("id").notEmpty().withMessage("Order ID is required in the URL"),

  body("status")
    .notEmpty()
    .withMessage("Status is required")
    .isIn(["Pending", "Processing", "Shipped", "Delivered", "Cancelled"])
    .withMessage("Invalid order status value"),
];
