const express = require('express')
const router = express.Router()
const userRouter = require('./user.router')
const categoryRouter = require('./category.router')
const productRouter = require('./product.router')
const cartRouter = require('./cart.router')
const wishlistRouter = require('../router/wishlist.router')
const OrderRouter = require('../router/order.router')
const BlogRouter = require('../router/blog.router')
const ReviewRouter = require('../router/review.router')
const VendorRouter = require('../router/vendor.router')
const BlogCategoryRouter = require('./blogCategory.router')

router.use("/api/v1/auth", userRouter)
router.use("/api/v1", categoryRouter)
router.use("/api/v1", productRouter )
router.use("/api/v1",cartRouter)
router.use("/api/v1", wishlistRouter)
router.use("/api/v1", OrderRouter)
router.use("/api/v1", BlogRouter)
router.use("/api/v1", ReviewRouter)
router.use("/api/v1", VendorRouter)
router.use("/api/v1", BlogCategoryRouter)


module.exports = router

