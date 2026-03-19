const couponService = require("../services/coupon.service");

const getAllCoupons = async (req, res) => {
  try {
    const coupons = await couponService.getAllCoupons();

    res.status(200).json({
      results: coupons.length,
      data: coupons,
    });
  } catch (error) {
    if (error.status)
      return res.status(error.status).json({ message: error.message });
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const getCouponById = async (req, res) => {
  try {
    const coupon = await couponService.getCouponById(req.params.id);
    res.status(200).json({ data: coupon });
  } catch (error) {
    if (error.status)
      return res.status(error.status).json({ message: error.message });
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const createCoupon = async (req, res) => {
  try {
    const newCoupon = await couponService.createCoupon(req.body);

    res.status(201).json({
      message: "Coupon created successfully",
      data: newCoupon,
    });
  } catch (error) {
    if (error.status)
      return res.status(error.status).json({ message: error.message });
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const updateCoupon = async (req, res) => {
  try {
    const updatedCoupon = await couponService.updateCoupon(
      req.params.id,
      req.body,
    );

    res.status(200).json({
      message: "Coupon updated successfully",
      data: updatedCoupon,
    });
  } catch (error) {
    if (error.status)
      return res.status(error.status).json({ message: error.message });
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const deleteCoupon = async (req, res) => {
  try {
    await couponService.deleteCoupon(req.params.id);
    res.status(200).json({ message: "Coupon deleted successfully" });
  } catch (error) {
    if (error.status)
      return res.status(error.status).json({ message: error.message });
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

module.exports = {
  createCoupon,
  getAllCoupons,
  getCouponById,
  updateCoupon,
  deleteCoupon,
};
