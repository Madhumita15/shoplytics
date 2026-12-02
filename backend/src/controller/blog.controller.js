const {
  createBlogService,
  getAllBlogByCustomerService,
  getAllBlogServiceByAdmin,
  updateBlogService,
  deleteBlogService,
  getBlogBySlugService,
  changeBlogStatusSrvice,
} = require("../services/blog.service");
const httpStatusCode = require("../utils/httpStatusCode");

class BlogController {
  async createBlog(req, res) {
    const { categoryId, title, content } = req.body;
    console.log(req.body)
    const file = req.file;
    console.log("file from controiller", req.file)
    const blog = await createBlogService({ categoryId, title, content, file });
    return res.status(httpStatusCode.CREATED).json({
      success: true,
      message: "Blog created successfully!",
      data: blog,
    });
  }

  async getAllBlogByAdmin(req, res) {
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 5
    const offset = (page - 1) * limit
    const {blogs, totalBlogs, totalPages} = await getAllBlogServiceByAdmin({offset, limit});
    return res.status(httpStatusCode.OK).json({
      success: true,
      message: "Blog fetched successfully!",
      data: blogs,
      totalBlogs: totalBlogs,
      totalPages: totalPages,
      limit: limit
    });
  }

  async getAllBlogByCustomer(req, res) {
    const blogs = await getAllBlogByCustomerService();
    return res.status(httpStatusCode.OK).json({
      success: true,
      message: "Blog fetched successfully!",
      data: blogs,
    });
  }


  async getBlogBySlug(req, res){
    const {slug} = req.params
    const blog = await getBlogBySlugService(slug);
    return res.status(httpStatusCode.OK).json({
      success: true,
      message: "Blog fetched successfully!",
      data: blog,
    });
  }

  async updateBlog(req, res) {
    const { title, content, categoryId } = req.body;
    const file = req.file;
    const { slug } = req.params;
    const blogs = await updateBlogService({
      title,
      content,
      categoryId,
      file,
      slug,
    });
    return res.status(httpStatusCode.OK).json({
      success: true,
      message: "Blog updated successfully!",
      data: blogs,
    });
  }

  async deleteBlog(req, res) {
    const { slug } = req.params;
    await deleteBlogService(slug);
    return res.status(httpStatusCode.OK).json({
      success: true,
      message: "Blog deleted successfully!",
    });
  }

  async changeBlogStatus(req, res) {
    const { slug } = req.params;
    const {status} = req.body
    await changeBlogStatusSrvice({slug, status});
    return res.status(httpStatusCode.OK).json({
      success: true,
      message: "Blog updated successfully!",
    });
  }
}

module.exports = new BlogController();
