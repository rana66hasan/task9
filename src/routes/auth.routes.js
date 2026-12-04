const express = require("express")
const router = express.Router()

const authController = require("../controllers/auth.controller")
const authMiddleware = require("../middlewares/auth.middleware")

const asyncHandler = require("../utils/asyncHandler")
const { limiter, loginLimiter } = require("../middlewares/limiter")
const { signupValidation, loginValidation } = require("../validate/auth.validation")

router.post("/refresh-token", asyncHandler(authController.refreshToken))
router.post("/signup", limiter, signupValidation, asyncHandler(authController.signup))
router.post("/login", loginLimiter, loginValidation, asyncHandler(authController.login))
router.post("/logout", authMiddleware, asyncHandler(authController.logout))
router.get("/profile", authMiddleware, asyncHandler(authController.getProfile))
router.put("/profile", authMiddleware, asyncHandler(authController.updateProfile))

module.exports = router