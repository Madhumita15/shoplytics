const { Otp } = require("../association/association");
const generateOtp = async ({ userId }) => {
  const otp = Math.ceil(1000 + Math.random() * 9000).toString();
  const expiryTime = new Date(Date.now() + 5 * 60 * 1000);
  await Otp.create({
    userId: userId,
    otp: otp,
    expiresAt: expiryTime,
  });
  return otp;
};

module.exports = generateOtp;
