const Cart = require("../models/cart.model");
const Coupon = require("../models/coupon.model");
const { recalcCart } = require("../utils/cart.utils");

const getCart = async (cartId) => {
  const cart = await Cart.findById(cartId);
  if (!cart) throw { status: 404, message: "Cart not found" };
  return cart;
};

const createCart = async (userId) => {
  return await Cart.create({
    userId,
    items: [],
    totalPrice: 0,
    coupon: null,
  });
};

const addItem = async (cartId, itemData) => {
  const { productId, quantity, priceAtTime } = itemData;

  const cart = await Cart.findById(cartId);
  if (!cart) throw { status: 404, message: "Cart not found" };

  const existingItem = cart.items.find(
    (item) => item.productId.toString() === productId.toString(),
  );

  if (existingItem) {
    existingItem.quantity += quantity;
    existingItem.subtotal = existingItem.quantity * existingItem.priceAtTime;
  } else {
    cart.items.push({
      productId,
      quantity,
      priceAtTime,
      subtotal: quantity * priceAtTime,
    });
  }

  recalcCart(cart);
  await cart.save();
  return cart;
};

const updateItemQuantity = async (cartId, productId, quantity) => {
  const cart = await Cart.findById(cartId);
  if (!cart) throw { status: 404, message: "Cart not found" };

  const item = cart.items.find(
    (i) => i.productId.toString() === productId.toString(),
  );

  if (!item) throw { status: 404, message: "Item not found in cart" };

  item.quantity = quantity;

  recalcCart(cart);
  await cart.save();
  return cart;
};

const removeItemFromCart = async (cartId, productId) => {
  const cart = await Cart.findById(cartId);
  if (!cart) throw { status: 404, message: "Cart not found" };

  const initialLength = cart.items.length;
  cart.items = cart.items.filter(
    (item) => item.productId.toString() !== productId.toString(),
  );

  if (cart.items.length === initialLength) {
    throw { status: 404, message: "Item not found in cart" };
  }

  recalcCart(cart);
  await cart.save();
  return cart;
};

const clearCart = async (cartId) => {
  const cart = await Cart.findById(cartId);
  if (!cart) throw { status: 404, message: "Cart not found" };

  cart.items = [];
  cart.totalPrice = 0;
  cart.coupon = null;
  cart.discount = 0;
  cart.totalAfterDiscount = 0;

  await cart.save();
  return cart;
};

const applyCoupon = async (cartId, code) => {
  const cart = await Cart.findById(cartId);
  if (!cart) throw { status: 404, message: "Cart not found" };

  if (cart.coupon) {
    throw { status: 400, message: "Remove the current coupon first" };
  }

  const coupon = await Coupon.findOne({ code: code.toUpperCase() });

  if (!coupon) throw { status: 404, message: "Coupon not found" };
  if (!coupon.isActive) throw { status: 400, message: "Coupon inactive" };
  if (new Date(coupon.expiresAt) < new Date())
    throw { status: 400, message: "Coupon expired" };
  if (coupon.usedCount >= coupon.usageLimit)
    throw { status: 400, message: "Coupon usage limit reached" };
  if (cart.totalPrice < coupon.minCartValue)
    throw { status: 400, message: "Cart value too low" };

  let discount = 0;
  if (coupon.type === "percentage") {
    discount = (cart.totalPrice * coupon.value) / 100;
    if (coupon.maxDiscount) discount = Math.min(discount, coupon.maxDiscount);
  } else {
    discount = coupon.value;
  }

  discount = Math.min(discount, cart.totalPrice);

  cart.coupon = coupon.code;
  cart.discount = discount;
  cart.totalAfterDiscount = cart.totalPrice - discount;

  await cart.save();
  return cart;
};

const removeCoupon = async (cartId) => {
  const cart = await Cart.findById(cartId);
  if (!cart) throw { status: 404, message: "Cart not found" };

  if (!cart.coupon) {
    throw { status: 400, message: "No coupon applied to this cart" };
  }

  cart.coupon = null;
  cart.discount = 0;
  cart.totalAfterDiscount = cart.totalPrice;

  await cart.save();
  return cart;
};

module.exports = {
  getCart,
  createCart,
  addItem,
  updateItemQuantity,
  removeItemFromCart,
  clearCart,
  applyCoupon,
  removeCoupon,
};
