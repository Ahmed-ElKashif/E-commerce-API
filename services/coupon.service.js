const Coupon = require("../models/coupon.model");

const getAllCoupons = async () => {
  return await Coupon.find();
};

const getCouponById = async (id) => {
  const coupon = await Coupon.findById(id);
  if (!coupon) throw { status: 404, message: "Coupon not found" };
  return coupon;
};

const createCoupon = async (couponData) => {
  try {
    return await Coupon.create(couponData);
  } catch (error) {
    if (error.code === 11000) {
      throw { status: 400, message: "Coupon code already exists" };
    }
    throw error; // Passes standard validation errors up to the controller
  }
};

const updateCoupon = async (id, updateData) => {
  // Strip out fields that should never be updated manually
  const { code, usedCount, _id, ...safeUpdateData } = updateData;

  const updatedCoupon = await Coupon.findByIdAndUpdate(id, safeUpdateData, {
    new: true,
    runValidators: true,
  });

  if (!updatedCoupon) throw { status: 404, message: "Coupon not found" };
  return updatedCoupon;
};

const deleteCoupon = async (id) => {
  const deletedCoupon = await Coupon.findByIdAndDelete(id);
  if (!deletedCoupon) throw { status: 404, message: "Coupon not found" };
  return deletedCoupon;
};

module.exports = {
  getAllCoupons,
  getCouponById,
  createCoupon,
  updateCoupon,
  deleteCoupon,
};
