const cartService = require("../services/cart.service");

const getCart = async (req, res) => {
  try {
    const cart = await cartService.getCart(req.params.cartId);
    res.status(200).json(cart);
  } catch (error) {
    if (error.status)
      return res.status(error.status).json({ message: error.message });
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const createCartController = async (req, res) => {
  try {
    const newCart = await cartService.createCart(req.body.userId);
    res.status(201).json(newCart);
  } catch (error) {
    if (error.status)
      return res.status(error.status).json({ message: error.message });
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const addItemController = async (req, res) => {
  try {
    const cart = await cartService.addItem(req.params.cartId, req.body);
    res.status(200).json(cart);
  } catch (error) {
    if (error.status)
      return res.status(error.status).json({ message: error.message });
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const updateItemQuantityController = async (req, res) => {
  try {
    const { cartId, productId } = req.params;
    const { quantity } = req.body;

    const cart = await cartService.updateItemQuantity(
      cartId,
      productId,
      quantity,
    );
    res.status(200).json(cart);
  } catch (error) {
    if (error.status)
      return res.status(error.status).json({ message: error.message });
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const removeItemFromCartController = async (req, res) => {
  try {
    const { cartId, productId } = req.params;

    const cart = await cartService.removeItemFromCart(cartId, productId);
    res.status(200).json(cart);
  } catch (error) {
    if (error.status)
      return res.status(error.status).json({ message: error.message });
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const clearCart = async (req, res) => {
  try {
    const cart = await cartService.clearCart(req.params.cartId);
    res.status(200).json(cart);
  } catch (error) {
    if (error.status)
      return res.status(error.status).json({ message: error.message });
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const applyCoupon = async (req, res) => {
  try {
    const { cartId } = req.params;
    const { code } = req.body;

    const cart = await cartService.applyCoupon(cartId, code);
    res.status(200).json({ message: "Coupon applied", cart });
  } catch (error) {
    if (error.status)
      return res.status(error.status).json({ message: error.message });
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const removeCoupon = async (req, res) => {
  try {
    const cart = await cartService.removeCoupon(req.params.cartId);
    res.status(200).json({ message: "Coupon removed successfully", cart });
  } catch (error) {
    if (error.status)
      return res.status(error.status).json({ message: error.message });
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

module.exports = {
  getCart,
  addItemController,
  createCartController,
  updateItemQuantityController,
  removeItemFromCartController,
  clearCart,
  applyCoupon,
  removeCoupon,
};
