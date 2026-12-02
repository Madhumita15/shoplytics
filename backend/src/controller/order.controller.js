const { createOrderService, getAllOrdersService } = require("../services/order.service")
const httpStatusCode = require("../utils/httpStatusCode")

class OrderController{
    async createOrder(req, res){
        const userId = req.user.id
        const order = await createOrderService({userId})
        return res.status(httpStatusCode.CREATED).json({
            success: true,
            message: "Order created successfully!",
            data: order
        })
    }


    async getAllOrder(req, res){
        const userId = req.user.id
        const orders = await getAllOrdersService(userId)

        return res.status(httpStatusCode.OK).json({
            success: true,
            message: "Order fetched successfully!",
            data: orders
        })
    }

}

module.exports = new OrderController()