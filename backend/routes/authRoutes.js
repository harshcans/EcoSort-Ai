
const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const {
  loginLimiter,
  otpLimiter,
  resendOtpLimiter,
} = require("../middleware/authRateLimiter");

const {
  register,
  verifyOTP,
  resendOTP,
  login,
  refreshToken,
  logout,
  getMe,
} = require("../controllers/authController");


const router = express.Router();

router.post("/register", register);
router.post("/verify-otp", otpLimiter, verifyOTP);
router.post("/resend-otp", resendOtpLimiter, resendOTP);
router.post("/login", loginLimiter, login);
router.post("/refresh-token", refreshToken);
router.post("/logout", logout);
router.get("/me", authMiddleware, getMe);

module.exports = router;
