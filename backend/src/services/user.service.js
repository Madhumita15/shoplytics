const { User } = require("../association/association");
const httpStatusCode = require("../utils/httpStatusCode");
const SendEmail = require("../utils/sendEmail");

const getAllPendingVendorsService = async () => {
  const users = await User.findAll({
    where: { vendorStatus: "pending", role: "vendor" },
  });
  if (users.length === 0) {
    const error = new Error("No Vendors found");
    error.statusCode = httpStatusCode.OK;
    throw error;
  }

  return users;
};

const updateVendorStatusService = async ({ userId, status }) => {
  const user = await User.findByPk(userId);
  if (!user) {
    const error = new Error("Vendor not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }

  if (user.vendorStatus !== "pending") {
    const error = new Error("Vendor status already updated");
    error.statusCode = httpStatusCode.BAD_REQUEST;
    throw error;
  }
  user.vendorStatus = status;
  await user.save();
  if (user.vendorStatus === "approved") {
    await SendEmail.sendVendorApprovalEmail(user);
  }
  if (user.vendorStatus === "rejected") {
    await SendEmail.sendVendorRejectionEmail(user);
  }
  return user;
};


const getAllVendorsService = async()=>{
   const users = await User.findAll({
    where: { vendorStatus: "approved", role: "vendor" },
  });
  if (users.length === 0) {
    const error = new Error("No Vendors found");
    error.statusCode = httpStatusCode.OK;
    throw error;
  }

  return users;
}

module.exports = { getAllPendingVendorsService, updateVendorStatusService, getAllVendorsService };
