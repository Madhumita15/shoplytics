const httpStatusCode = require("../utils/httpStatusCode");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
class AuthMiddleware {
  static async verifyToken(req, res, next) {
    try {
      const accessToken = req.headers.authorization;
      if (!accessToken || !accessToken.startsWith("Bearer ")) {
        return res.status(httpStatusCode.UNAUTHORIZED).json({
          success: false,
          message: "Token not provided",
        });
      }

      const cleanToken = accessToken.split(" ")[1];
      // console.log("cleantoken1", cleanToken)
      const decode = jwt.verify(cleanToken, process.env.JWT_ACCESS_SECRET_KEY);
      // console.log("decode1",decode)
      const user = await User.findOne({ where: { id: decode.id } });
      // console.log("user1", user)
      if (!user) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "User not found",
        });
      }
      //  console.log("user2", user)

      req.user = {
        id: user.id,
        role: user.role,
        vendorStatus: user.vendorStatus ?? null,
        name: user.name,
        email: user.email,
        profile_image: user.profile_image
      };

      next();
    } catch (error) {
      return res.status(httpStatusCode.BAD_REQUEST).json({
        success: false,
        message: "Expire or invalid  token",
      });
    }
  }

  static roleCheck(...roles) {
    return (req, res, next) => {
      if (!roles.includes(req.user.role)) {
        return res.status(httpStatusCode.FORBIDDEN).json({
          success: false,
          message: "Access Denied",
        });
      }
      next();
    };
  }
}

module.exports = AuthMiddleware;
