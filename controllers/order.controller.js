const orderService = require("../services/order.service");

const createOrder = async (req, res) => {
  try {
    const { cartId } = req.params;
    const newOrder = await orderService.createOrder(cartId, req.body);

    res.status(201).json({
      message: "Order placed successfully",
      order: newOrder,
    });
  } catch (error) {
    if (error.status)
      return res.status(error.status).json({ message: error.message });
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const getUserOrders = async (req, res) => {
  try {
    const { userId } = req.params;
    const userOrders = await orderService.getUserOrders(userId);

    res.status(200).json({
      results: userOrders.length,
      data: userOrders,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await orderService.getOrderById(id);

    res.status(200).json({ data: order });
  } catch (error) {
    if (error.status)
      return res.status(error.status).json({ message: error.message });
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updatedOrder = await orderService.updateOrderStatus(id, status);

    res.status(200).json({
      message: "Order status updated successfully",
      data: updatedOrder,
    });
  } catch (error) {
    if (error.status)
      return res.status(error.status).json({ message: error.message });
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

module.exports = {
  createOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
};
