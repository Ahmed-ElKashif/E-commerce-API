let { Carts } = require("../data/CartItems");

// Helper Recalculate Cart Total Price
const recalcCart = (cart) => {
  cart.totalPrice = cart.items.reduce((sum, item) => {
    item.subtotal = item.quantity * item.priceAtTime;
    return sum + item.subtotal;
  }, 0);
};

const clearCart = (cart) => {
  cart.items = [];
  cart.totalPrice = 0;
  cart.coupon = null;
  cart.discount = 0;
  cart.totalAfterDiscount = 0;
};

module.exports = { recalcCart, clearCart };
