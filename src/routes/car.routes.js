const express = require("express")
const router = express.Router()
const id = require("../middlewares/id")

const carController = require("../controllers/car.controller")
const authMiddleware = require("../middlewares/auth.middleware")
const asyncHandler = require("../utils/asyncHandler")

router.get("/", asyncHandler(carController.getCars))
router.get("/featured", asyncHandler(carController.getFeaturedCars))
router.get("/:id", [id], asyncHandler(carController.getCarById))

router.post("/", authMiddleware, asyncHandler(carController.createCar))
router.put("/:id", [id], authMiddleware, asyncHandler(carController.updateCar))
router.delete("/:id", [id], authMiddleware, asyncHandler(carController.deleteCar))
router.patch("/:id/availability", [id], authMiddleware, asyncHandler(carController.updateAvailability))

module.exports = router