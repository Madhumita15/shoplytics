const BlogCategory = require('../models/blogCategory.model')
const httpStatusCode = require("../utils/httpStatusCode");

const createBlogCategoryService = async ({ name, description }) => {
  const existingCategory = await BlogCategory.findOne({ where: { name: name } });
  if (existingCategory) {
    const error = new Error("Category is already created");
    error.statusCode = httpStatusCode.BAD_REQUEST;
    throw error;
  }

  const newCategory = await BlogCategory.create({
    name: name,
    description: description,
  });

  return newCategory;
};

const getBlogCategoryByIdService = async (id) => {
  const category = await BlogCategory.findByPk(id);
  if (!category) {
    const error = new Error("Category not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }

  return category;
};

const getAllBlogCategoryService = async () => {
  const categories = await BlogCategory.findAll();
  if (categories.length === 0) {
    const error = new Error("No category found");
    error.statusCode = httpStatusCode.OK;
    throw error;
  }

  return categories;
};

const updateBlogCategoryService = async ({ name, description, id }) => {
  const category = await BlogCategory.findByPk(id);
  if (!category) {
    const error = new Error("Category not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }

  category.name = name;
  category.description = description;

  const updatedCategory = await category.save();
  return updatedCategory;
};

const deleteBlogCategoryService = async (id) => {
  const category = await BlogCategory.findByPk(id);
  if (!category) {
    const error = new Error("Category not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }
  await BlogCategory.destroy({ where: { id: id } });
  return category;
};

const changeBlogCategoryStatusService = async ({ id, status }) => {
  const category = await BlogCategory.findByPk(id);
  if (!category) {
    const error = new Error("Category not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }
  category.status = status;
  await category.save()
  return category;
};

module.exports = {
  createBlogCategoryService,
  getAllBlogCategoryService,
  getBlogCategoryByIdService,
  updateBlogCategoryService,
  deleteBlogCategoryService,
  changeBlogCategoryStatusService
};
