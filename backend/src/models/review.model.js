const { DataTypes } = require("sequelize");
const sequelize = require("../config/dbCon");

const Review = sequelize.define(
  "review",
  {
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    productId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    ratings: {
      type: DataTypes.DECIMAL(2, 1),
      allowNull: false,
      defaultValue: 0.0,
    },
    Comment: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
  },
  {
    indexes: [
        {
            unique: true,
            fields: ["productId", "userId"]
        }
    ]
    
  },
  {
    timestamps: true,
  },
);

module.exports = Review;
