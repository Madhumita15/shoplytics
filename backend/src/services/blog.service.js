const { Blog, BlogCategory } = require("../association/association");
const generateSlugify = require("../utils/generateSlug");
const httpStatusCode = require("../utils/httpStatusCode");
const cloudinary = require("../config/cloudinary.config");
const createBlogService = async ({ title, content, file, categoryId }) => {
  const blog = await Blog.findOne({ where: { title: title } });
  if (blog) {
    const error = new Error("Blog with this title already created");
    error.statusCode = httpStatusCode.BAD_REQUEST;
    throw error;
  }
  console.log("categoryid", categoryId)

  const category = await BlogCategory.findByPk(categoryId);
  console.log("category", category)
  if (!category) {
    const error = new Error("Category not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }

  const slug = generateSlugify({ title, category });
console.log("file", file)
  const newBlog = await Blog.create({
    title: title,
    content: content,
    slug: slug,
    categoryId: categoryId,
    blog_image: file ? file.path : null,
    blog_public_id: file ? file.filename : null,
  });

  return newBlog;
};

const getAllBlogServiceByAdmin = async ({offset, limit}) => {
  const {count, rows} = await Blog.findAndCountAll({
    include: [
      {
        model: BlogCategory,
        as: "category",
      },
    ],
    limit,
    offset,
    distinct: true,
    order: [["createdAt", "DESC"]]
  });

  if (rows.length == 0) {
    const error = new Error("No Blogs Found");
    error.statusCode = httpStatusCode.OK;
    throw error;
  }

  return {
    blogs: rows,
    totalBlogs: count,
    limit: limit,
    totalPages: Math.ceil(count / limit)
  };
};

const getAllBlogByCustomerService = async () => {
  const blogs = await Blog.findAll({
    where: { status: "active" },
    include: [
      {
        model: BlogCategory,
        as: "category",
      },
    ],
  });

  if (blogs.length == 0) {
    const error = new Error("No Blogs Found");
    error.statusCode = httpStatusCode.OK;
    throw error;
  }

  return blogs;
};

const getBlogBySlugService = async (slug) => {
  const blog = await Blog.findOne({ where: { slug: slug } });
  console.log("here")
  if (!blog) {
    const error = new Error("Blog not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }

  return blog;
};

const updateBlogService = async ({
  slug,
  title,
  content,
  categoryId,
  file,
}) => {
  const blog = await Blog.findOne({ where: { slug: slug } });
  if (!blog) {
    const error = new Error("Blog not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }
  const category = await BlogCategory.findByPk(categoryId);
  if (!category) {
    const error = new Error("Category not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }
  const newSlug = generateSlugify({ title, category });

  blog.title = title ?? blog.title;
  blog.content = content ?? blog.content;
  blog.slug = newSlug ?? blog.slug;
  blog.categoryId = categoryId ?? blog.categoryId;

  if (file) {
    if (blog.blog_image) {
      await cloudinary.uploader.destroy(blog.blog_public_id);
    }
    blog.blog_image = file.path;
    blog.blog_public_id = file.filename;
  }

  await blog.save();

  const updatedBlog = await Blog.findOne({ where: { slug: newSlug } });
  return updatedBlog;
};

const deleteBlogService = async (slug) => {
  const blog = await Blog.findOne({ where: { slug: slug } });
  if (!blog) {
    const error = new Error("Blog not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }
  if (blog.blog_image) {
    await cloudinary.uploader.destroy(blog.blog_public_id);
  }
  await Blog.destroy({ where: { slug: slug } });
  return;
};

const changeBlogStatusSrvice = async ({ slug, status }) => {
  const blog = await Blog.findOne({ where: { slug: slug } });
  if (!blog) {
    const error = new Error("Blog not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }

  blog.status = status;
  await blog.save();
  return blog;
};

module.exports = {
  createBlogService,
  getAllBlogServiceByAdmin,
  getAllBlogByCustomerService,
  getBlogBySlugService,
  updateBlogService,
  deleteBlogService,
  changeBlogStatusSrvice,
};
