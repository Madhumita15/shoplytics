const { DataTypes } = require("sequelize");
const sequelize = require("../config/dbCon");

const OrderItem = sequelize.define(
  "orderItem",
  {
    orderId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    productId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    productVariantId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
  },
  {
    indexes: [
        {
            unique: true,
            fields: ["orderId", "productVariantId"]
        }
    ]

  },
  {
    timestamps: true,
  },
);

module.exports = OrderItem;
