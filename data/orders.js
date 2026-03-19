let Orders = [
  {
    id: "order1",
    userId: "user123",
    cartItems: [
      {
        productId: "p1",
        quantity: 2,
        priceAtTime: 1200,
        subtotal: 2400,
      },
    ],
    shippingAddress: {
      city: "Cairo",
      street: "123 Main St",
      phone: "01012345678",
    },
    paymentMethod: "CashOnDelivery", // or "CreditCard"
    shippingPrice: 50,
    totalOrderPrice: 2350, // (Cart totalAfterDiscount + shippingPrice)
    appliedCoupon: "SAVE10",
    status: "Pending", // Pending -> Processing -> Shipped -> Delivered
    createdAt: "2026-03-17T12:00:00.000Z",
  },
];
module.exports = { Orders };
