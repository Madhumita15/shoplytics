const { Review, Product, User } = require("../association/association");
const httpStatusCode = require("../utils/httpStatusCode");
const updateProductReviewSummery = require("../utils/productReviewSummery");

const createReviewService = async ({ ratings, productId, userId, Comment }) => {
  const review = await Review.findOne({where: {userId: userId, productId: productId }});
  console.log("user3")
  if (review) {
    const error = new Error("You are already created review for this product");
    error.statusCode = httpStatusCode.BAD_REQUEST;
    throw error;
  }
  console.log("user4")

  const newReview = await Review.create({
    ratings: ratings,
    productId: productId,
    userId: userId,
    Comment: Comment,
  });

  console.log("user5")
  await updateProductReviewSummery(productId);

  return newReview;
};

const getAllProductReviewService = async (productId) => {
  const reviews = await Review.findAll({
    where: { productId: productId },
    include: [
      {
        model: User,
        as: "user",
        attributes: {
          exclude: [
            "refreshToken",
            "password",
            "profile_public_id",
            "createdAt",
            "updatedAt",
            "isEmailVerifed",
          ],
        },
      },
    ],
  });
  if (reviews.length === 0) {
    const error = new Error("reviews not found");
    error.statusCode = httpStatusCode.OK;
    throw error;
  }

  return reviews;
};

const updateReviewService = async ({
  reviewId,
  userId,
  ratings,
  Comment,
  productId,
}) => {
  const review = await Review.findOne({where: {
    id: reviewId,
    userId: userId
  }});
  if (!review) {
    const error = new Error(
      "review not found or you are not the owner of this review",
    );
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }

  review.comment = Comment ?? review.Comment;
  review.ratings = ratings ?? review.ratings;

  await review.save();
  await updateProductReviewSummery(productId);
  return review;
};

const deleteReviewService = async ({ reviewId, userId, productId }) => {
  const review = await Review.findOne({where:{
    id: reviewId,
    userId: userId
  }});
  if (!review) {
    const error = new Error(
      "review not found or you are not the owner of this review",
    );
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }

  await review.destroy();
  await updateProductReviewSummery(productId);
  return;
};


const getAllCustomerReviews = async()=>{
  const reviews = await Review.findAll({
    include: [
      {
        model: User,
        as: "user",
        attributes: {
          exclude: ["refreshToken", "password", ""]
        }
      },
      {
        model: Product,
        as: "product"
      }
    ]
  })
  return reviews
}


module.exports = {
  createReviewService,
  getAllProductReviewService,
  updateReviewService,
  deleteReviewService,
  getAllCustomerReviews
};
