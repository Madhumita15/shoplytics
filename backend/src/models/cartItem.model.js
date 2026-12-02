const { DataTypes } = require("sequelize");
const sequelize = require("../config/dbCon");

const cartItem = sequelize.define(
  "cartItem",
  {
    cartId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    productId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    productVariantId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    indexes: [
      {
        unique: true,
        fields: ["cartId", "productVariantId"],
      },
    ],
  },
  {
    timestamps: true,
  },
);

module.exports = cartItem;
