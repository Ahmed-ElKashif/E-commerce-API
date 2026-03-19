const { body, param } = require("express-validator");

exports.createCouponValidation = [
  body("code").notEmpty().withMessage("code is required"),
  body("type")
    .isIn(["percentage", "fixed"])
    .withMessage("type must be percentage or fixed"),
  body("value").isFloat({ min: 0 }).withMessage("value must be positive"),
  body("minCartValue")
    .isFloat({ min: 0 })
    .withMessage("minCartValue must be >= 0"),
  body("maxDiscount").optional().isFloat({ min: 0 }),
  body("usageLimit").isInt({ min: 1 }),
  body("expiresAt").isISO8601().withMessage("invalid date format"),
];

exports.getCouponValidator = [
  param("id").notEmpty().withMessage("Coupon ID is required"),
];

exports.updateCouponValidator = [
  param("id").notEmpty().withMessage("Coupon ID is required"),

  body("type")
    .optional()
    .isIn(["percentage", "fixed"])
    .withMessage("type must be percentage or fixed"),

  body("value")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("value must be positive"),

  body("minCartValue").optional().isFloat({ min: 0 }),

  body("maxDiscount").optional().isFloat({ min: 0 }),

  body("usageLimit").optional().isInt({ min: 1 }),

  body("expiresAt").optional().isISO8601().withMessage("invalid date format"),

  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("isActive must be a boolean true/false"),
];
