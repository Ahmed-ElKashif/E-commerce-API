let Carts = [
  {
    id: "cart1",
    items: [
      {
        productId: "p1",
        quantity: 1,
        priceAtTime: 1000,
        subtotal: 1000,
      },
      {
        productId: "p2",
        quantity: 2,
        priceAtTime: 150,
        subtotal: 300,
      },
    ],
    totalPrice: 1300,
    coupon: "SAVE10",
  },
];

module.exports = { Carts };
