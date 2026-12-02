const generateOtp = require("./generateOtp")
const transporter = require('../config/mailConfig')

class SendEmail{
    static async verifyEmail(user){
        try {
            const otp = await generateOtp({userId: user.id})
            await transporter.sendMail({
        from: process.env.EMAIL_FROM,
        to: user.email,
        subject: "otp- verify your account",
        html: `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Verify Your Email</title>
        </head>

        <body style="
          margin: 0;
          padding: 0;
          background-color: #f4f6f8;
          font-family: Arial, Helvetica, sans-serif;
          color: #333333;
        ">

          <div style="
            max-width: 600px;
            margin: 40px auto;
            background-color: #ffffff;
            border-radius: 10px;
            overflow: hidden;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          ">

            <!-- Header -->
            <div style="
              background-color: #4f46e5;
              padding: 25px;
              text-align: center;
            ">
              <h1 style="
                margin: 0;
                color: #ffffff;
                font-size: 24px;
              ">
                Verify Your Email
              </h1>
            </div>

            <!-- Content -->
            <div style="padding: 35px;">

              <h2 style="
                margin-top: 0;
                color: #222222;
              ">
                Hello ${user.name},
              </h2>

              <p style="
                font-size: 16px;
                line-height: 1.6;
              ">
                Thank you for creating an account with us.
                Please use the verification code below to verify your email address.
              </p>

              <!-- OTP -->
              <div style="
                margin: 30px 0;
                text-align: center;
              ">

                <p style="
                  margin-bottom: 10px;
                  color: #555555;
                  font-size: 15px;
                ">
                  Your Verification Code
                </p>

                <div style="
                  display: inline-block;
                  padding: 15px 30px;
                  background-color: #f3f4f6;
                  border: 1px solid #e5e7eb;
                  border-radius: 8px;
                  font-size: 30px;
                  font-weight: bold;
                  letter-spacing: 8px;
                  color: #4f46e5;
                ">
                  ${otp}
                </div>

              </div>

              <p style="
                font-size: 15px;
                line-height: 1.6;
                color: #555555;
              ">
                This OTP is required to verify your account.
                Please do not share this code with anyone.
              </p>

              <p style="
                font-size: 15px;
                line-height: 1.6;
                color: #555555;
              ">
                If you did not create this account, you can safely ignore this email.
              </p>

              <p style="
                margin-top: 30px;
                font-size: 15px;
              ">
                Thank you,<br />
                <strong>Admin Team</strong>
              </p>

            </div>

            <!-- Footer -->
            <div style="
              background-color: #f8f9fa;
              padding: 20px;
              text-align: center;
              color: #888888;
              font-size: 12px;
            ">
              <p style="margin: 0;">
                This is an automated email. Please do not reply.
              </p>
            </div>

          </div>

        </body>
        </html>
      `,
      });
      return otp;

            
        } catch (error) {
            throw error
            
        }

    }


    static sendVendorApprovalEmail = async (user) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: user.email,
      subject: "Congratulations! Your Shoplytics Vendor Account Has Been Approved",
      html: `
        <!DOCTYPE html>
        <html lang="en">
        <body style="margin:0;padding:30px;background:#f4f6f8;font-family:Arial,sans-serif;color:#333;">
          <div style="max-width:600px;margin:auto;background:#fff;border-radius:10px;overflow:hidden;">

            <div style="background:#16a34a;padding:25px;text-align:center;">
              <h1 style="color:#fff;margin:0;">Vendor Account Approved!</h1>
            </div>

            <div style="padding:35px;">
              <h2>Hello ${user.name},</h2>

              <p style="font-size:16px;line-height:1.7;">
                Great news! Your vendor registration request on
                <strong>Shoplytics</strong> has been successfully approved
                by our admin team.
              </p>

              <p style="font-size:16px;line-height:1.7;">
                You can now log in to your Shoplytics account and access
                your Vendor Dashboard.
              </p>

              <div style="text-align:center;margin:30px 0;">
                <a href="${process.env.FRONTEND_URL}/vendor/login"
                  style="background:#16a34a;color:#fff;padding:14px 28px;
                  text-decoration:none;border-radius:6px;font-weight:bold;">
                  Login to Your Dashboard
                </a>
              </div>

              <p style="font-size:15px;line-height:1.7;">
                You can now manage your shop, add products, track orders
                and grow your business with Shoplytics.
              </p>

              <p>Thank you for choosing Shoplytics!</p>

              <p>Best Regards,<br/><strong>Shoplytics Admin Team</strong></p>
            </div>

            <div style="background:#f8f9fa;padding:18px;text-align:center;
              color:#888;font-size:12px;">
              This is an automated email. Please do not reply.
            </div>

          </div>
        </body>
        </html>
      `,
    });

    return true;
  } catch (error) {
    throw error;
  }


 
};

 static sendVendorRejectionEmail = async (user) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: user.email,
      subject: "Update Regarding Your Shoplytics Vendor Registration",
      html: `
        <!DOCTYPE html>
        <html lang="en">
        <body style="margin:0;padding:30px;background:#f4f6f8;font-family:Arial,sans-serif;color:#333;">
          <div style="max-width:600px;margin:auto;background:#fff;border-radius:10px;overflow:hidden;">

            <div style="background:#dc2626;padding:25px;text-align:center;">
              <h1 style="color:#fff;margin:0;">Vendor Request Update</h1>
            </div>

            <div style="padding:35px;">
              <h2>Hello ${user.name},</h2>

              <p style="font-size:16px;line-height:1.7;">
                Thank you for your interest in becoming a vendor on
                <strong>Shoplytics</strong>.
              </p>

              <p style="font-size:16px;line-height:1.7;">
                After reviewing your registration request, we regret to
                inform you that your vendor application has not been
                approved by our admin team at this time.
              </p>

              <p style="font-size:15px;line-height:1.7;">
                We appreciate your interest in Shoplytics.
                If you have any questions, please contact our support team.
              </p>

              <p>Best Regards,<br/><strong>Shoplytics Admin Team</strong></p>
            </div>

            <div style="background:#f8f9fa;padding:18px;text-align:center;color:#888;font-size:12px;">
              This is an automated email. Please do not reply.
            </div>

          </div>
        </body>
        </html>
      `,
    });

    return true;
  } catch (error) {
    throw error;
  }
};

}
 module.exports = SendEmail