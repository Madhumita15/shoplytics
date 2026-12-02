const {
  Cart,
  CartItem,
  User,
  Product,
  ProductVariant,
} = require("../association/association");
const httpStatusCode = require("../utils/httpStatusCode");

const createCartService = async ({
  user,
  productId,
  quantity,
  productVariantId,
}) => {
  let cart = await Cart.findOne({ where: { userId: user.id } });
  if (!cart) {
    cart = await Cart.create({ userId: user.id });
  }

  let cartItem = await CartItem.findOne({
    where: {
      cartId: cart.id,
      productId: productId,
      productVariantId: productVariantId,
    },
  });
  if (!cartItem) {
    const product = await Product.findOne({ where: { id: productId } });
    if (!product) {
      const error = new Error("Product not found");
      error.statusCode = httpStatusCode.BAD_REQUEST;
      throw error;
    }

    const productVariant = await ProductVariant.findOne({
      where: { productId: productId, id: productVariantId },
    });
    if (!productVariant) {
      const error = new Error(
        "This product variant does not belong to the selected product",
      );
      error.statusCode = httpStatusCode.BAD_REQUEST;
      throw error;
    }

    cartItem = await CartItem.create({
      cartId: cart.id,
      productId: productId,
      quantity: quantity,
      productVariantId: productVariantId,
    });
  } else {
    cartItem.quantity = cartItem.quantity + quantity;
  }
  await cartItem.save();
  return cart;
};

const getAllCartService = async (user) => {
  const carts = await Cart.findAll({
    where: { userId: user.id },
    include: [
      {
        model: CartItem,
        as: "cartItems",
        include: [
          {
            model: Product,
            as: "product",
            attributes: {
              exclude: ["createdAt", "updatedAt", "product_public_id"],
            },
          },

          {
            model: ProductVariant,
            as: "productVariant",
            attributes: {
              exclude: ["createdAt", "updatedAt"],
            },
          },
        ],
      },
      {
        model: User,
        as: "user",
        attributes: {
          exclude: [
            "refreshToken",
            "password",
            "profile_public_id",
            "userId",
            "createdAt",
            "updatedAt",
            "isEmailVerifed",
          ],
        },
      },
    ],
  });

  if (carts.length === 0) {
    const error = new Error("No cart founds");
    error.statusCode = httpStatusCode.OK;
    throw error;
  }

  const data = carts.map((cart) => {
    const cartData = cart.get({ plain: true });

    cartData.cartItems = cartData.cartItems.map((cartitem) => {
      if (cartitem.product.product_image) {
        cartitem.product.product_image = JSON.parse(
          cartitem.product.product_image,
        );
      }
      return cartitem;
    });
    return cartData;
  });
  return data;
};

const updateCartItemQuantityService = async ({
  cartItemId,
  quantity,
  action,
  user,
}) => {
  const findCartItem = await CartItem.findOne({
    where: { id: cartItemId },
    include: [
      {
        model: Cart,
        as: "cart",
        where: { userId: user.id },
      },
      {
        model: Product,
        as: "product",
      },
      {
        model: ProductVariant,
        as: "productVariant",
      },
    ],
  });
  if (!findCartItem) {
    const error = new Error("cart item not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }

  if (quantity === 0) {
    await findCartItem.destroy();
    return findCartItem;
  }

  if (action === "increase") {
    const totalQuantity = findCartItem.quantity + quantity;
    if (totalQuantity > findCartItem.productVariant.stock) {
      const error = new Error("Quantity is bigger than product stock");
      error.statusCode = httpStatusCode.BAD_REQUEST;
      throw error;
    }
    findCartItem.quantity = findCartItem.quantity + quantity;
  }

  if (action === "decrease") {
    if (quantity > findCartItem.quantity) {
      const error = new Error("cart item quantity is less than your quantity ");
      error.statusCode = httpStatusCode.BAD_REQUEST;
      throw error;
    }
    findCartItem.quantity = findCartItem.quantity - quantity;
  }

  await findCartItem.save();

  const updateFindCartItem = findCartItem.get({ plain: true });

  const updatedFindCartItem = {
    ...updateFindCartItem,
    product: {
      ...updateFindCartItem.product,
      product_image: JSON.parse(updateFindCartItem.product.product_image),
      product_public_id: JSON.parse(
        updateFindCartItem.product.product_public_id,
      ),
    },
  };
  return updatedFindCartItem;
};

const removeCartItemService = async ({ cartItemId, user, cartId }) => {
  const cartItem = await CartItem.findOne({
    where: { id: cartItemId, cartId: cartId },
    include: [
      {
        model: Cart,
        as: "cart",
        where: { userId: user.id },
      },
    ],
  });
  if (!cartItem) {
    const error = new Error("cart item not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }

  await cartItem.destroy();
  return cartItem;
};

const clearCartService = async (user) => {
  const cart = await Cart.findOne({ where: { userId: user.id } });
  if (!cart) {
    const error = new Error("cart not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }
  await CartItem.destroy({where: {cartId: cart.id}});
  return cart;
};

module.exports = {
  createCartService,
  getAllCartService,
  updateCartItemQuantityService,
  clearCartService,
  removeCartItemService,
};
