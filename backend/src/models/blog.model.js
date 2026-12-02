const { DataTypes } = require("sequelize");
const sequelize = require("../config/dbCon");
const Blog = sequelize.define(
  "blog",
  {
    title: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    categoryId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    blog_image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    blog_public_id: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("published", "unpublished"),
      defaultValue: "published",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = Blog;
