const Product = require("../models/product.model");
const {
  getProductByIdService,
  createProductService,
  getProductByCustomerService,
  getProductsByAdminService,
  getProductsByVendorService,
  updateProductService,
  deleteProductServices,
  changeProductStatusService,
  changeProductApprovalStatusService,
  getLatestProductService,
} = require("../services/product.service");
const httpStatusCode = require("../utils/httpStatusCode");

class ProductController {
  async createProduct(req, res) {
    const { title, description, variants, category } = req.body;
    let files;
    if (req.files) {
      files = req.files;
    }
    const user = req.user;
    console.log("product3")

    const product = await createProductService({
      title,
      description,
      variants,
      category,
      files,
      user,
    });
    console.log("product4")
    return res.status(httpStatusCode.CREATED).json({
      success: true,
      message: "Product created successfully!",
      data: product,
    });
  }

  async getProductById(req, res) {
    const { id } = req.params;
    const product = await getProductByIdService(id);
    return res.status(httpStatusCode.OK).json({
      success: true,
      message: "Product fetch successfully!",
      data: product,
    });
  }

  async getProductByCustomer(req, res) {
    const products = await getProductByCustomerService();
    return res.status(httpStatusCode.OK).json({
      success: true,
      message: "Products fetch successfully!",
      data: products,
    });
  }

  async getProductByAdmin(req, res) {
    const page = Number(req.query.page) || 1
    console.log("page",page)
    const limit = Number(req.query.limit) || 5
    const offset = (page - 1) * limit
    const {products, totalProducts} = await getProductsByAdminService({limit, offset});
    return res.status(httpStatusCode.OK).json({
      success: true,
      message: "Products fetch successfully!",
      data: products,
      totalPages: Math.ceil(totalProducts / limit),
      totalProducts: totalProducts,
      currentPage: page,
      limit: limit

    });
  }

  async getProductByVendor(req, res) {
    if (req.user.role === "vendor") {
      if (req.user.vendorStatus !== "approved") {
        return res.status(httpStatusCode.FORBIDDEN).json({
          success: false,
          message: "After admin approved you can get your create product",
        });
      }
    }
    const id = req.user.id;
    const products = await getProductsByVendorService(id);
    return res.status(httpStatusCode.OK).json({
      success: true,
      message: "Products fetch successfully!",
      data: products,
    });
  }

  async updateProduct(req, res) {
    const { id } = req.params;
    const { title, description, category, variants } = req.body;
    let files;
    if (req.files) {
      files = req.files;
    }
    console.log("array1")
    const product = await updateProductService({
      title,
      description,
      category,
      variants,
      id,
      files,
      user: req.user,
    });
    console.log("array2")
    return res.status(httpStatusCode.OK).json({
      success: true,
      message: "Products updated successfully!",
      data: product,
    });
  }

  async deleteProduct(req, res) {
    const { id } = req.params;
    const user = req.user;
    await deleteProductServices({ id, user });
    return res.status(httpStatusCode.OK).json({
      success: true,
      message: "Products deleted successfully!",
    });
  }

  async changeProductStatus(req, res) {
    const { id } = req.params;
    const { status } = req.body;
    const product = await changeProductStatusService({ id, status });
    return res.status(httpStatusCode.OK).json({
      success: true,
      message: "Product status update successfully!",
      data: product,
    });
  }

  async changeProductApprovalStatus(req, res) {
    const { id } = req.params;
    const { approvalStatus } = req.body;
    const product = await changeProductApprovalStatusService({
      id,
      approvalStatus,
    });
    return res.status(httpStatusCode.OK).json({
      success: true,
      message: "Product approvalStatus update  successfully!",
      data: product,
    });
  }


  async getLatestProduct(req, res){
    const products = await getLatestProductService();
    return res.status(httpStatusCode.OK).json({
      success: true,
      message: "Products fetch successfully!",
      data: products,
    });

  }
}

module.exports = new ProductController();
