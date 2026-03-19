const express = require("express");
const router = express.Router();
const CouponController = require("../controllers/coupon.controller");
const {
  createCouponValidation,
  getCouponValidator,
  updateCouponValidator,
} = require("../validators/coupon.validator");
const { validate } = require("../middlewares/validate");

router
  .route("/")
  .get(CouponController.getAllCoupons)
  .post(createCouponValidation, validate, CouponController.createCoupon);

// Methods for a specific ID "/:id"
router
  .route("/:id")
  .get(getCouponValidator, validate, CouponController.getCouponById)
  .patch(updateCouponValidator, validate, CouponController.updateCoupon)
  .delete(getCouponValidator, validate, CouponController.deleteCoupon);

module.exports = router;
