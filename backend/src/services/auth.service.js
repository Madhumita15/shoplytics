const httpStatusCode = require("../utils/httpStatusCode");
const User = require("../models/user.model");
const { Otp } = require("../association/association");
const sendEmail = require("../utils/sendEmail");
const {
  generateAccessToken,
  generateRefreshToken,
} = require("../utils/generateToken");
const cloudinary = require("../config/cloudinary.config");

const registerService = async ({ name, email, password, file }) => {
  const existingEmail = await User.findOne({ where: { email: email } });
  if (existingEmail) {
    if (file) {
      await cloudinary.uploader.destroy(file.path);
    }

    const error = new Error("Email already exist");
    error.statusCode = httpStatusCode.BAD_REQUEST;
    throw error;
  }

  const newUser = await User.create({
    name: name,
    email: email,
    password: password,
    role: "customer",
    profile_image: file ? file.path : null,
    profile_public_id: file ? file.filename : null,
  });

  await sendEmail.verifyEmail(newUser);

  return newUser;
};


const vendorRegisterService = async ({ name, email, password, file, shopName, shopAddress }) => {
  const existingEmail = await User.findOne({ where: { email: email } });
  if (existingEmail) {
    if (file) {
      await cloudinary.uploader.destroy(file.path);
    }

    const error = new Error("Email already exist");
    error.statusCode = httpStatusCode.BAD_REQUEST;
    throw error;
  }

  const newUser = await User.create({
    name: name,
    email: email,
    password: password,
    shopName: shopName,
    shopAddress: shopAddress,
    vendorStatus: "pending",
    role: "vendor",
    profile_image: file ? file.path : null,
    profile_public_id: file ? file.filename : null,
  });

  await sendEmail.verifyEmail(newUser);

  return newUser;
};

const verifyMailService = async ({ email, otp }) => {
  const user = await User.findOne({ where: { email: email } });

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }

  if (user.isEmailVerifed) {
    const error = new Error("User email already verified");
    error.statusCode = httpStatusCode.BAD_REQUEST;
    throw error;
  }

  const findOtp = await Otp.findOne({ where: { otp: otp, userId: user.id } });
  if (!findOtp) {
    const error = new Error("Invalid OTP, Try again!");
    error.statusCode = httpStatusCode.BAD_REQUEST;
    throw error;
  }

  const currentTime = new Date();
  const expireTime = findOtp.expiresAt;
  if (currentTime > expireTime) {
    await sendEmail.verifyEmail(user);
    const error = new Error("OTP expired, new otp send to your email");
    error.statusCode = httpStatusCode.BAD_REQUEST;
    throw error;
  }

  user.isEmailVerifed = true;
  await user.save();
  await Otp.destroy({ where: { userId: user.id } });
  return user;
};

const loginService = async ({ email, password }) => {
  const user = await User.findOne({ where: { email: email } });
  if (!user) {
    const error = new Error("User not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }

  if (!user.isEmailVerifed) {
    const error = new Error("User email is not verified");
    error.statusCode = httpStatusCode.BAD_REQUEST;
    throw error;
  }

  const isMatch = user.comparePassword(password);
  if (!isMatch) {
    const error = new Error("Invalid credentials");
    error.statusCode = httpStatusCode.BAD_REQUEST;
    throw error;
  }

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);
  user.refreshToken = refreshToken
  await user.save()
  return { accessToken, refreshToken, user };
};


const logoutService = async(userId)=>{
  const user = await User.findByPk(userId)
  if(!user){
    const error = new Error("User not found")
    error.statusCode = httpStatusCode.NOT_FOUND
    throw error
  }

  user.refreshToken = null;
  await user.save()
  return 



}





module.exports = { registerService, verifyMailService, loginService, vendorRegisterService, logoutService };
