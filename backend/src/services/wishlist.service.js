const {
  Wishlist,
  Product,
  User,
  ProductVariant,
} = require("../association/association");
const httpStatusCode = require("../utils/httpStatusCode");


const createWishlistService = async ({ productId, userId }) => {
  const product = await Product.findOne({
    where: { id: productId, status: "active", approvalStatus: "approved" },
  });
  if (!product) {
    const error = new Error("Product not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }
  let wishlist = await Wishlist.findOne({
    where: { productId: productId, userId: userId },
  });
  if (wishlist) {
    await wishlist.destroy({ where: { userId: userId, productId: productId } });
    return {
      message: "Product remove from wishlist",
      data: {},
      statusCode: 200,
    };
  } else {
    wishlist = await Wishlist.create({
      productId: productId,
      userId: userId,
    });
    return {
      data: wishlist,
      message: "Product is added to wishlist",
      statusCode: 201,
    };
  }
};




const getAllWishlistService = async (userId) => {
    console.log("getwishlist")
  const wishlists = await Wishlist.findAll({
    where: { userId: userId },
    include: [
      {
        model: Product,
        as: "product",
        include: [
          {
            model: ProductVariant,
            as: "productVariants",
          },
        ],
      },
      {
        model: User,
        as: "user",
        attributes: {
          exclude: [
            "createdAt",
            "updatedAt",
            "password",
            "refreshToken",
            "isEmailVerifed",
            "isActive",
          ],
        },
      },
    ],
  });
  if (wishlists.length === 0) {
    const error = new Error("No wishlist data found");
    error.statusCode = httpStatusCode.OK;
    throw error;
  }

  const updatedWishList = wishlists.map((wishItem)=> {
    const wishData = wishItem.get({plain: true})

    wishData.product.product_image = JSON.parse(wishData.product.product_image)
    wishData.product.product_public_id = JSON.parse(wishData.product.product_public_id)
    return wishData
  })
  return updatedWishList;
};

module.exports = { createWishlistService, getAllWishlistService };
