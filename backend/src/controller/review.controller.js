const { createReviewService, getAllProductReviewService, updateReviewService, deleteReviewService, getAllCustomerReviews } = require("../services/review.service")
const httpStatusCode = require("../utils/httpStatusCode")

class ReviewController{

    async createReview(req, res){
        const {productId,  ratings, Comment} = req.body
        const userId = req.user.id;
        console.log("user1")
        const review = await createReviewService({productId, userId, ratings, Comment})
        console.log("user2")
        return res.status(httpStatusCode.CREATED).json({
            success: true,
            message: "Review created successfully!",
            data: review
        })


    }

    async getAllProductReview(req, res){
        const {productId} = req.params
        const reviews = await getAllProductReviewService(productId)
         return res.status(httpStatusCode.OK).json({
            success: true,
            message: "Review fetched successfully!",
            data: reviews
        })

    }


    async getAllReviews(req, res){
        const reviews = await getAllCustomerReviews()
         return res.status(httpStatusCode.OK).json({
            success: true,
            message: "Review fetched successfully!",
            data: reviews
        })

    }

    async updateReview(req, res){
        const reviewId = req.params.id
        const userId = req.user.id;
        const {ratings, Comment} = req.body
        const review = await updateReviewService({reviewId, userId, ratings, Comment})
        return res.status(httpStatusCode.OK).json({
            success: true,
            message: "Review updated successfully!",
            data: review
        })


    }


     async deleteReview(req, res){
       const reviewId = req.params.id
       const userId = req.user.id
        const review = await deleteReviewService({ userId, reviewId})
        return res.status(httpStatusCode.OK).json({
            success: true,
            message: "Review updated successfully!",
            data: review
        })


    }
}

module.exports = new ReviewController()