const { getAllPendingVendorsService, updateVendorStatusService, getAllVendorsService } = require("../services/user.service")
const httpStatusCode = require("../utils/httpStatusCode")

class UserController{

    async getAllPendingVendors(req, res){
        const users = await getAllPendingVendorsService()
        return res.status(httpStatusCode.OK).json({
            success: true,
            message: "Fetched all pending vendors successfully!",
            data: users
        })

    }

    async updateVendorStatus(req, res){
        const {userId} = req.params
        const {status} = req.body
        const user = await updateVendorStatusService({userId, status})
         return res.status(httpStatusCode.OK).json({
            success: true,
            message: "update vendor status successfully!",
            data: user
        })


    }


     async getAllVendors(req, res){
        const users = await getAllVendorsService()
        return res.status(httpStatusCode.OK).json({
            success: true,
            message: "Fetched all vendors successfully!",
            data: users
        })

    }

}

module.exports = new UserController()