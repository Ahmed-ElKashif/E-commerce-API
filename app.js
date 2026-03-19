const express = require("express");
const app = express();

app.use(express.json());

const cartRouter = require("./routes/cart.routes");
const couponRouter = require("./routes/coupon.routes");
const OrderRouter = require("./routes/order.routes");

// Mount Routes
app.use("/api/cart", cartRouter);
app.use("/api/coupons", couponRouter);
app.use("/api/order", OrderRouter);

module.exports = app;
