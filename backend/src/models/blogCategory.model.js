const { DataTypes } = require("sequelize");
const sequelize = require("../config/dbCon");

const BlogCategory = sequelize.define(
  'blogCategory',
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      trim: true,
    },
    description: {
      type: DataTypes.STRING,
      allowNull: false,
      trim: true,
    },
    status: {
      type: DataTypes.ENUM("active", "inActive"),
      defaultValue: "active",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = BlogCategory;
