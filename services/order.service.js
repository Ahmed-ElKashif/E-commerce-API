const Order = require("../models/order.model");
const Cart = require("../models/cart.model");
const Coupon = require("../models/coupon.model");
const { clearCart } = require("../utils/cart.utils");

const createOrder = async (cartId, orderData) => {
  const {
    userId,
    shippingAddress,
    paymentMethod = "CashOnDelivery",
  } = orderData;

  // 1. Fetch Cart
  const cart = await Cart.findById(cartId);
  if (!cart) throw { status: 404, message: "Cart not found" };
  if (cart.items.length === 0) throw { status: 400, message: "Cart is empty" };

  // 2. Calculate Final Price
  const shippingPrice = 50;
  const totalOrderPrice = cart.totalAfterDiscount
    ? cart.totalAfterDiscount + shippingPrice
    : cart.totalPrice + shippingPrice;

  // 3. Handle Coupon usage limit
  if (cart.coupon) {
    const appliedCoupon = await Coupon.findOne({ code: cart.coupon });
    if (appliedCoupon) {
      appliedCoupon.usedCount += 1;
      await appliedCoupon.save();
    }
  }

  // 4. Create the Order
  const newOrder = await Order.create({
    userId,
    cartItems: cart.items,
    shippingAddress,
    paymentMethod,
    shippingPrice,
    totalOrderPrice,
    appliedCoupon: cart.coupon,
    status: "Pending",
  });

  // 5. Empty the user's cart
  clearCart(cart);
  await cart.save();

  return newOrder;
};

const getUserOrders = async (userId) => {
  return await Order.find({ userId });
};

const getOrderById = async (id) => {
  const order = await Order.findById(id);
  if (!order) throw { status: 404, message: "Order not found" };
  return order;
};

const updateOrderStatus = async (id, status) => {
  const order = await Order.findById(id);
  if (!order) throw { status: 404, message: "Order not found" };

  // Business Logic Guard
  if (order.status === "Delivered" || order.status === "Cancelled") {
    throw {
      status: 400,
      message: `Cannot change status of a ${order.status} order`,
    };
  }

  order.status = status;
  await order.save();
  return order;
};

module.exports = {
  createOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
};
