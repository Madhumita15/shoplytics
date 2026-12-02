const { Category } = require("../association/association");
const httpStatusCode = require("../utils/httpStatusCode");

const createCategoryService = async ({ name, description }) => {
  const existingCategory = await Category.findOne({ where: { name: name } });
  if (existingCategory) {
    const error = new Error("Category is already created");
    error.statusCode = httpStatusCode.BAD_REQUEST;
    throw error;
  }

  const newCategory = await Category.create({
    name: name,
    description: description,
  });

  return newCategory;
};

const getCategoryByIdService = async (id) => {
  const category = await Category.findByPk(id);
  if (!category) {
    const error = new Error("Category not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }

  return category;
};

const getAllCategoryService = async () => {
  const categories = await Category.findAll({
    order: [["createdAt", "DESC"]]

  });
  if (categories.length === 0) {
    const error = new Error("No category found");
    error.statusCode = httpStatusCode.OK;
    throw error;
  }
  return categories
};

const updateCategoryService = async ({ name, description, id }) => {
  const category = await Category.findByPk(id);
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

const deleteCategoryService = async (id) => {
  const category = await Category.findByPk(id);
  if (!category) {
    const error = new Error("Category not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }
  await Category.destroy({ where: { id: id } });
  return category;
};

const changeCategoryStatusService = async ({ id, status }) => {
  const category = await Category.findByPk(id);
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
  createCategoryService,
  updateCategoryService,
  deleteCategoryService,
  getCategoryByIdService,
  getAllCategoryService,
  changeCategoryStatusService,
};
