import bcrypt from 'bcrypt';
import svgCaptcha from 'svg-captcha';
import { authDetails, transporter } from "../../midddleware/nodemailer/index.js";
import { v4 as uuidv4 } from 'uuid';
import { AdminModel, CaptchaModel } from '../../model/admin.js';
import { CreateJWTtoken } from '../../midddleware/jwt_token/createtoken.js';
import jwt from 'jsonwebtoken';

//Generate CAPTCHA 
export const generateCaptcha = async (req, res) => {
  try {
    // Create captcha
    const captcha = svgCaptcha.create();
    const captchaId = uuidv4();

    // Save to MongoDB
    await CaptchaModel.create({
      captchaId,
      text: captcha.text,
      createdAt: new Date()
    });

    const captchaDoc = await CaptchaModel.findOne({ captchaId });

    if (!captchaDoc) {
      return res.status(500).json({ message: 'Captcha generated but not found' });
    }


    return res.status(200).json({
      message: 'Captcha generated and fetched',
      captchaId: captchaDoc.captchaId,
      text: captchaDoc.text,
      svg: captcha.data,
    });

  } catch (error) {
    return res.status(500).json({ message: 'Error generating captcha', error: error.message });
  }
};

//Login
export const loginReq = async (req, res) => {
  const { email, password, captcha, captchaId } = req.body;

  // captcha presence check
  if (!captcha || !captchaId) {
    return res.status(400).json({ message: 'Captcha and captchaId are required' });
  }

  try {
    // Fetch captcha from DB
    const captchaDoc = await CaptchaModel.findOne({ captchaId });

    if (!captchaDoc) {
      return res.status(400).json({ message: 'Captcha expired or not found' });
    }

    // Compare user input with actual captcha text
    if (captcha.toLowerCase() !== captchaDoc.text.toLowerCase()) {
      return res.status(400).json({ message: 'Incorrect captcha' });
    }

    // Delete captcha after use
    await CaptchaModel.deleteOne({ captchaId });

    // Check email & password
    const user = await AdminModel.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }
    const Token = await CreateJWTtoken(user);

    const cookiesdata = {
      maxAge: 24 * 60 * 60 * 1000,
      httpOnly: true,
      sameSite: "Strict",
    }
    res.cookie('token', Token, cookiesdata);
    res.cookie('role', user.role, cookiesdata);
    res.cookie('email', user.email, cookiesdata);
    res.status(200).json({
      message: 'Login successful',
      user: {
        username: user.username,
        email: user.email,
        role: user.role
      }
    });

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

//LogOut
export const logoutReq = async (req, res) => {
  try {
    // Clear token and role cookies
    res.clearCookie('token');
    res.clearCookie('role');

    // Optionally, you can send a logout message or redirect the user to a different page
    return res.status(200).json({ message: "User logged out successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "An error occurred while logging out" });
  }
}

//Forgot Password
export const forgotPassword = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  try {
    //Verify user
    const user = await AdminModel.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found with this email" });
    }

    //Create reset token (valid for 10 mins)
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRETKEY,
      { expiresIn: "10m" }
    );

    //Construct frontend reset link
    const resetLink = `${process.env.FRONTEND_URL}/confirm-password/${token}`;

    //Email content
    await transporter.sendMail({
      from: authDetails.admin,
      to: user.email,
      subject: "Password Reset Request", // email subject
      html: `
        <!DOCTYPE html>
        <html>
          <head><title>Password Reset</title></head>
          <body>
            <div>
              <p>Hello ${user.username || user.email},</p>
              <p>You requested a password reset for your CMS account.</p>
              <p>Click the link below to reset your password:</p>
              <a href="${resetLink}" target="_blank">${resetLink}</a>
              <p>This link will expire in 10 minutes.</p>
              <br />
              <p>If you did not request this, please ignore this email.</p>
              <p>Regards,<br />Team CSM</p>
            </div>
          </body>
        </html>
      `,
    });

    //Respond success
    return res.status(200).json({
      token,
      message: "Password reset link sent to your email.",
    });

  } catch (err) {
    console.error("Forgot password error:", err);
    return res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
};

//Reset Password
export const resetPassword = async (req, res) => {
  const { token } = req.params;
  const { newPassword } = req.body;
  if (!newPassword || newPassword.length < 8) {
    return res.status(400).json({
      message: "New password is required and must be at least 8 characters.",
    });
  }

  try {
    //Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRETKEY);

    //Find the user
    const user = await AdminModel.findById(decoded.id);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    //Hash the new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    //Update the user's password
    user.password = hashedPassword;
    await user.save();

    //Send confirmation email
    await transporter.sendMail({
      from: authDetails.admin,
      to: user.email,
      subject: "Your Password Has Been Reset",
      html: `
        <!DOCTYPE html>
        <html>
          <body>
            <div>
              <p>Hello ${user.username || user.email},</p>
              <p>This is a confirmation that your password was successfully reset.</p>
              <p>If you didn't request this change, please contact support immediately.</p>
              <br />
              <p>Thank you,<br/>Team CSM</p>
            </div>
          </body>
        </html>
      `
    });

    return res.status(200).json({ message: "Password has been reset successfully." });

  } catch (err) {
    return res.status(400).json({
      message: "Invalid or expired token.",
      error: err.message,
    });
  }
};

