const express=require("express")
const router=express.Router()
const authMiddleware=require("../middlewares/auth.middleware")

const asyncHandler=require("../utils/asyncHandler")
const adminController=require("../controllers/admin.controller")

router.get("/stats", authMiddleware, asyncHandler(adminController.getStats))
router.get("/users", authMiddleware, asyncHandler(adminController.getUsers))

module.exports=router
