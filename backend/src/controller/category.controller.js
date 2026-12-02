const {
  createCategoryService,
  getAllCategoryService,
  getCategoryByIdService,
  updateCategoryService,
  deleteCategoryService,
  changeCategoryStatusService,
} = require("../services/category.service");
const httpStatusCode = require("../utils/httpStatusCode");

class CategoryController {
  async categoryCreation(req, res) {
    switch (req.method) {
      case "POST": {
        const { name, description } = req.body;
        if (!name || !description) {
          return res.status(httpStatusCode.BAD_REQUEST).json({
            success: false,
            message: "Name and description are required",
          });
        }
        if (req.user === "customer" || req.user === "vendor") {
          return res.status(httpStatusCode.FORBIDDEN).json({
            success: true,
            message: "You cannot create category",
          });
        }

        const category = await createCategoryService({ name, description });
        return res.status(httpStatusCode.CREATED).json({
          success: true,
          message: "Category created successfully!",
          data: category,
        });
      }

      case "GET": {
        const { id } = req.params;
        if (id) {
          const categoryById = await getCategoryByIdService(id);
          return res.status(httpStatusCode.OK).json({
            success: true,
            message: "Category fetch successfully!",
            data: categoryById,
          });
        } else {
          const categories = await getAllCategoryService();
          return res.status(httpStatusCode.OK).json({
            success: true,
            message: "Category fetch successfully!",
            data: categories,
          });
        }
      }

      case "PUT": {
        const { id } = req.params;
        const { name, description } = req.body;
        if (!name || !description) {
          return res.status(httpStatusCode.BAD_REQUEST).json({
            success: false,
            message: "Name and description are required",
          });
        }
        if (req.user === "customer" || req.user === "vendor") {
          return res.status(httpStatusCode.FORBIDDEN).json({
            success: true,
            message: "You cannot create category",
          });
        }

        const category = await updateCategoryService({ name, description, id });
        return res.status(httpStatusCode.OK).json({
          success: true,
          message: "Category updated successfully!",
          data: category,
        });
      }

      case "DELETE": {
        const { id } = req.params;
        if (req.user === "customer" || req.user === "vendor") {
          return res.status(httpStatusCode.FORBIDDEN).json({
            success: true,
            message: "You cannot create category",
          });
        }
        await deleteCategoryService(id);
        return res.status(httpStatusCode.OK).json({
          success: true,
          message: "Category deleted successfully!",
        });
      }


      case "PATCH": {
        const {id} = req.params
        const {status} = req.body
        if(!status){
          return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "status is required",
          })
          
        }
        if(req.user.role === "vendor" || req.user.role === "customer"){
          return res.status(httpStatusCode.FORBIDDEN).json({
          success: false,
          message: "you cannot update status",
          })

        }
        const category = await changeCategoryStatusService({id, status})
        return res.status(httpStatusCode.OK).json({
          success: true,
          message: "Category updated successfully!",
          data: category
        })
      }

      default:
        break;
    }
  }
}

module.exports = new CategoryController();
