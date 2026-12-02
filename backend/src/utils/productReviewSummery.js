const { Product, Review } = require("../association/association");

const updateProductReviewSummery = async (productId) => {
  const stats = await Review.findOne({
    attributes: [
      [Review.sequelize.fn("COUNT", Review.sequelize.col("id")), "total_Reviews"],
      [
        Review.sequelize.fn("AVG", Review.sequelize.col("ratings")),
        "average_ratings",
      ],
    ],
    where: { productId },
    raw: true,
  });

  await Product.update(
    {
        average_ratings: Number(stats.average_ratings) || 0,
        total_reviews: Number(stats.total_reviews)
    },
    {
      where: { id: productId },
    },
  );
};

module.exports = updateProductReviewSummery;
