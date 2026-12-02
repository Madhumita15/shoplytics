const Otp = require("../models/otp.model");
const User = require("../models/user.model");
const Product = require("../models/product.model");
const ProductVariant = require("../models/productVariant.model");
const Category = require("../models/category.model");
const Cart = require("../models/cart.model");
const CartItem = require("../models/cartItem.model");
const Wishlist = require("../models/wishlist.model");
const Order = require("../models/order.model");
const OrderItem = require("../models/orderItem.model");
const Blog = require("../models/blog.model");
const BlogCategory = require("../models/blogCategory.model");
const Review = require('../models/review.model')

User.hasMany(Otp, {
  foreignKey: "userId",
  as: "otps",
});

Otp.belongsTo(User, {
  foreignKey: "userId",
  as: "user",
});

Product.hasMany(ProductVariant, {
  foreignKey: "productId",
  as: "productVariants",
});

ProductVariant.belongsTo(Product, {
  foreignKey: "productId",
  as: "product",
});

Category.hasMany(Product, {
  foreignKey: "category",
  as: "products",
});

Product.belongsTo(Category, {
  foreignKey: "category",
  as: "productCategory",
});

User.hasMany(Product, {
  foreignKey: "userId",
  as: "products",
});

Product.belongsTo(User, {
  foreignKey: "userId",
  as: "user",
});

Cart.hasMany(CartItem, {
  foreignKey: "cartId",
  as: "cartItems",
});

CartItem.belongsTo(Cart, {
  foreignKey: "cartId",
  as: "cart",
});

Cart.belongsTo(User, {
  foreignKey: "userId",
  as: "user",
});

User.belongsTo(Cart, {
  foreignKey: "userId",
  as: "cart",
});

CartItem.belongsTo(Product, {
  foreignKey: "productId",
  as: "product",
});

Product.hasMany(CartItem, {
  foreignKey: "productId",
  as: "cartItems",
});

CartItem.belongsTo(ProductVariant, {
  foreignKey: "productVariantId",
  as: "productVariant",
});

ProductVariant.hasMany(CartItem, {
  foreignKey: "productVariantId",
  as: "cartItems",
});

Wishlist.belongsTo(User, {
  foreignKey: "userId",
  as: "user",
});

User.hasMany(Wishlist, {
  foreignKey: "userId",
  as: "wishlists",
});

Wishlist.belongsTo(Product, {
  foreignKey: "productId",
  as: "product",
});

Product.hasMany(Wishlist, {
  foreignKey: "productId",
  as: "wishlists",
});

Order.belongsTo(User, {
  foreignKey: "userId",
  as: "user",
});

User.hasMany(Order, {
  foreignKey: "userId",
  as: "orders",
});

OrderItem.belongsTo(Order, {
  foreignKey: "orderId",
  as: "order",
});

Order.hasMany(OrderItem, {
  foreignKey: "orderId",
  as: "orderItems",
});

OrderItem.belongsTo(Product, {
  foreignKey: "productId",
  as: "product",
});

Product.hasMany(OrderItem, {
  foreignKey: "productId",
  as: "orderItems",
});

OrderItem.belongsTo(ProductVariant, {
  foreignKey: "productVariantId",
  as: "productVariant",
});

ProductVariant.hasMany(OrderItem, {
  foreignKey: "productVariantId",
  as: "orderItems",
});

Blog.belongsTo(User, {
  foreignKey: "userId",
  as: "user",
});

User.hasMany(Blog, {
  foreignKey: "userId",
  as: "blogs",
});

Blog.belongsTo(BlogCategory, {
  foreignKey: "categoryId",
  as: "category",
});

BlogCategory.hasMany(Blog, {
  foreignKey: "categoryId",
  as: "blogs",
});


Review.belongsTo(User, {
  foreignKey: "userId",
  as: "user"
})


Review.belongsTo(Product, {
  foreignKey: "productId",
  as: "product"
})


User.hasMany(Review, {
  foreignKey: "userId",
  as: "reviews"

})


Product.hasMany(Review, {
  foreignKey: "productId",
  as: "reviews"

})
module.exports = {
  Otp,
  User,
  Category,
  Product,
  ProductVariant,
  Cart,
  CartItem,
  Wishlist,
  Order,
  OrderItem,
  Blog,
  BlogCategory,
  Review
};
