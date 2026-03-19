const express = require("express");
const router = express.Router();
const OrderController = require("../controllers/order.controller");
const {
  createOrderValidator,
  getUserOrdersValidator,
  getOrderByIdValidator,
  updateOrderStatusValidator,
} = require("../validators/order.validator");
const { validate } = require("../middlewares/validate");

router.post(
  "/:cartId",
  createOrderValidator,
  validate,
  OrderController.createOrder,
);

router.get(
  "/user/:userId",
  getUserOrdersValidator,
  validate,
  OrderController.getUserOrders,
);

router.get(
  "/:id",
  getOrderByIdValidator,
  validate,
  OrderController.getOrderById,
);

router.patch(
  "/:id/status",
  updateOrderStatusValidator,
  validate,
  OrderController.updateOrderStatus,
);

module.exports = router;
