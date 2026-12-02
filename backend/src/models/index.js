const sequelize = require('../config/dbCon')
const User = require('../models/user.model')
const Otp = require('../models/otp.model')
const Category = require('../models/category.model')
const Product = require('../models/product.model')
const ProductVariant = require('../models/productVariant.model')
const cart = require('../models/cart.model')
const cartItem = require('../models/cartItem.model')
const Wishlist = require('../models/wishlist.model')
const Order = require('../models/order.model')
const OrderItem = require('../models/orderItem.model')
const Blog = require('../models/blog.model')
const BlogCategory = require('../models/blogCategory.model')
const Review = require('../models/review.model')

sequelize
  .sync({ alter: true })
  .then(() => console.log("Database synced"))
  .catch((err) => console.log("Database synced err", err));

  module.exports = {User, Otp, Category, Product, ProductVariant, cart, cartItem, Wishlist, Order, OrderItem, Blog, BlogCategory, Review}