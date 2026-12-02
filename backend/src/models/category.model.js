const { DataTypes } = require("sequelize");
const sequelize = require("../config/dbCon");

const Category = sequelize.define(
  "category",
  {
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("active", "inActive"),
      defaultValue: "active"
    }
  },
  {
    timestamps: true,
  },
);

module.exports = Category
