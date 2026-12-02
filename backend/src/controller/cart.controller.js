const {
  createCartService,
  getAllCartService,
  updateCartItemQuantityService,
  removeCartItemService,
  clearCartService,
} = require("../services/cart.service");
const httpStatusCode = require("../utils/httpStatusCode");

class CartController {
  async createCart(req, res) {
    const user = req.user;
    const { quantity, productId, productVariantId } = req.body;
    const cart = await createCartService({ quantity, productId, user, productVariantId });
    return res.status(httpStatusCode.OK).json({
      success: true,
      message: "Cart created successfully!",
      data: cart,
    });
  }

  async getAllCart(req, res) {
    const user = req.user;
    const carts = await getAllCartService(user);
    return res.status(httpStatusCode.OK).json({
      success: true,
      message: "Cart fetched successfully!",
      data: carts,
    });
  }

  async updateCartQuantity(req, res) {
    const user = req.user;
    const { cartItemId } = req.params;
    const { action, quantity } = req.body;
    const cart = await updateCartItemQuantityService({
      user,
      cartItemId,
      action,
      quantity,
    });
    return res.status(httpStatusCode.OK).json({
      success: true,
      message: "Cart fetched successfully!",
      data: cart,
    });
  }


  async removeCartItem(req, res){
    const user = req.user
    const {cartId} = req.body
    const {cartItemId} = req.params
    console.log("hello")
    await removeCartItemService({user, cartId, cartItemId})
    return res.status(httpStatusCode.OK).json({
      success: true,
      message: "CartItem removed successfully!",
    });

  }


   async clearCart(req, res){
    const user = req.user
    await clearCartService(user)
    return res.status(httpStatusCode.OK).json({
      success: true,
      message: "Cart clear successfully!",
    });

  }
}
module.exports = new CartController();
