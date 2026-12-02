const {getAllWishlistService, createWishlistService} = require('../services/wishlist.service')
const httpStatusCode = require('../utils/httpStatusCode')

class WishlistController{
    async createWishlist (req, res){
        const {productId} = req.body
        const userId = req.user.id
        const {data, message, statusCode} = await createWishlistService({productId, userId})
        return res.status(statusCode).json({
            success: true,
            message: message,
            data: data
        })
    }



    async getAllWishlist(req, res){
        const userId = req.user.id
        const wishlists = await getAllWishlistService(userId)
        return res.status(httpStatusCode.OK).json({
            success: true,
            message: "Wishlists fetch successfully!",
            data: wishlists
        })
    }

}

module.exports = new WishlistController()