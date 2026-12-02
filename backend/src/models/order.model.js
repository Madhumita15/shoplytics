const { DataTypes } = require("sequelize");
const sequelize = require("../config/dbCon");

const Order = sequelize.define(
  "order",
  {
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    totalAmount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM(
        "pending",
        "confirmed",
        "processing",
        "shipped",
        "delivered",
        "cancelled",
      ),
      allowNull: false,
      defaultValue: "pending",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = Order;
