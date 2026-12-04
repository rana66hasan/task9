const express=require("express")
const router=express.Router()

const id=require("../middlewares/id")
const testDriveController = require("../controllers/testDrive.controller")
const authMiddleware = require("../middlewares/auth.middleware")
const asyncHandler = require("../utils/asyncHandler")

router.post("/", authMiddleware, asyncHandler(testDriveController.createTestDrive))
router.get("/my", authMiddleware, asyncHandler(testDriveController.getMyTestDrives))
router.get("/", authMiddleware, asyncHandler(testDriveController.getAllTestDrives))
router.patch("/:id/status",[id], authMiddleware, asyncHandler(testDriveController.updateTestDriveStatus))

module.exports=router