const {
  OrderItem,
  Cart,
  CartItem,
  ProductVariant,
  Product,
  Order,
} = require("../association/association");
const sequelize = require("../config/dbCon");
const httpStatusCode = require("../utils/httpStatusCode");

// sequelize.transaction(async (t) => {})	Starts a managed transaction.
// transaction: t	Includes that database operation in the transaction.
// throw error	Stops the callback and triggers rollback.
// return { newOrder }	Finishes successfully, so Sequelize commits automatically.

const createOrderService = async ({ userId }) => {
  return await sequelize.transaction(async (t) => {
    const carts = await Cart.findAll({
      where: { userId: userId },
      include: [
        {
          model: CartItem,
          as: "cartItems",
          include: [
            {
              model: ProductVariant,
              as: "productVariant",
            },
          ],
        },
      ],
      transaction: t,
    });
    if (
      carts.length === 0 ||
      carts.every((cart) => cart.cartItems.length === 0)
    ) {
      const error = new Error("Carts is empty");
      error.statusCode = httpStatusCode.NOT_FOUND;
      throw error;
    }

    let totalAmount = 0;

    for (const cart of carts) {
      for (const cartItem of cart.cartItems) {
        if (!cartItem.productVariant) {
          const error = new Error("Product variant not found");
          error.statusCode = httpStatusCode.BAD_REQUEST;
          throw error;
        }
        if (cartItem.quantity > cartItem.productVariant.stock) {
          const error = new Error("quantity is bigger than avilable stock");
          error.statusCode = httpStatusCode.BAD_REQUEST;
          throw error;
        }

        totalAmount =
          totalAmount + cartItem.quantity * cartItem.productVariant.price;
      }
    }

    const newOrder = await Order.create(
      {
        userId: userId,
        totalAmount: totalAmount,
      },
      {
        transaction: t,
      },
    );

    for (const cart of carts) {
      for (const cartItem of cart.cartItems) {
        await OrderItem.create(
          {
            productId: cartItem.productId,
            orderId: newOrder.id,
            price: cartItem.productVariant.price,
            quantity: cartItem.quantity,
            productVariantId: cartItem.productVariantId,
          },
          {
            transaction: t,
          },
        );
      }
    }

    await Cart.destroy({ where: { userId: userId }, transaction: t });

    return { newOrder };
  });
};

const getAllOrdersService = async (userId) => {
  const orders = await Order.findAll({
    where: { userId: userId },
    include: [
      {
        model: OrderItem,
        as: "orderItems",
        include: [
          {
            model: Product,
            as: "product",
          },
          {
            model: ProductVariant,
            as: "productVariant",
          },
        ],
      },
    ],
  });

  if (orders.length == 0) {
    const error = new Error("Products not found");
    error.statusCode = httpStatusCode.OK;
    throw error;
  }
  return orders;
};

module.exports = { createOrderService, getAllOrdersService };
