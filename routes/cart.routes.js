const express = require("express");
const router = express.Router();
const {
  addItemValidation,
  updateItemValidation,
  getCartValidation,
  removeItemValidation,
  clearCartValidation,
  applyCouponValidation,
  removeCouponValidation,
} = require("../validators/cart.Validator");
const { validate } = require("../middlewares/validate");
const cartController = require("../controllers/cart.controller");

// we will use router.route to handle similar url methods together

router.post("/", cartController.createCartController);

router.post(
  "/:cartId/apply-coupon",
  applyCouponValidation,
  validate,
  cartController.applyCoupon,
);

router
  .route("/:cartId")
  .get(getCartValidation, validate, cartController.getCart)
  .delete(clearCartValidation, validate, cartController.clearCart);

router.post(
  "/:cartId/items",
  addItemValidation,
  validate,
  cartController.addItemController,
);

router
  .route("/:cartId/items/:productId")
  .patch(
    updateItemValidation,
    validate,
    cartController.updateItemQuantityController,
  )
  .delete(
    removeItemValidation,
    validate,
    cartController.removeItemFromCartController,
  );

router.delete(
  "/:cartId/coupon",
  removeCouponValidation,
  validate,
  cartController.removeCoupon,
);

module.exports = router;
