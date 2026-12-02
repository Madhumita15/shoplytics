const { registerService, verifyMailService, loginService, vendorRegisterService, logoutService } = require("../services/auth.service")
const httpStatusCode = require("../utils/httpStatusCode")



class AuthController{

    async register(req, res){
      const {email, password, name} =  req.body
      const file = req.file
       await registerService({email, password, name, file})
      return res.status(httpStatusCode.CREATED).json({
        success: true,
        message: "User Registered Successfully! and otp send to your email",
      })

        
    }


    async vendorRegister(req, res){
      const {email, password, name, shopName, shopAddress} =  req.body
      const file = req.file
       await vendorRegisterService({email, password, name, shopName, shopAddress, file})
      return res.status(httpStatusCode.CREATED).json({
        success: true,
        message: "Vendor Registered Successfully! and otp send to your email, and wait for admin approval",
      })

        
    }


    async verifyEmail(req, res){
      const {email, otp} = req.body
      await verifyMailService({email, otp})
      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Email verified successfully"
      })

    }


    async login(req, res){
      const {email, password} = req.body
      const {user, accessToken, refreshToken} = await loginService({email, password})
      const userData = {
        _id: user._id,
        email: user.email,
        name: user.name,
        profile_image: user.profile_image,
        isEmailVerified: user.isEmailVerified,
        isActive: user.isActive,
        phone: user.phone,
        role: user.role,
        ...(user.role === "vendor" && {
          shopName: user.shopName,
          shopAddress: user.shopAddress,
          vendorStatus: user.vendorStatus
        })
      }
      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Login Successfully!",
        data: userData,
        accessToken: accessToken,
        refreshToken: refreshToken
      })


    }


    async logout(req, res){
      const userId = req.user.id
      await logoutService(userId)
      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Logout successfully!"
      })
    }

}

module.exports = new AuthController()