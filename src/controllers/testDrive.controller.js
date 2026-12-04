const TestDrive = require("../models/TestDrive")
const Car = require("../models/Car")
const collection = require("../utils/collection")

class testDriveController {
    createTestDrive = async (req, res) => {
        const { carId, requestedDate, notes } = req.body

        const car = await Car.findById(carId)

        if (!car) {
            const error = new Error("Car not found")
            error.statusCode = 404
            throw error
        }

        if (!car.isAvailable) {
            const error = new Error("Car is not available for test drive")
            error.statusCode = 400
            throw error
        }

        const testDrive = await TestDrive.create({
            userId: req.user.id,
            carId,
            requestedDate,
            notes
        })

        return res.status(201).json(
            collection.success("Test drive request created successfully", testDrive)
        )
    }
    getMyTestDrives = async (req, res) => {
        const testDrives = await TestDrive.find({
            userId: req.user.id
        }).populate("carId")

        return res.status(200).json(
            collection.success("Your test drive requests fetched successfully", testDrives)
        )
    }
    getAllTestDrives = async (req, res) => {
        const testDrives = await TestDrive.find()
            .populate("userId", "-password")
            .populate("carId")

        return res.status(200).json(
            collection.success("All test drive requests fetched successfully", testDrives)
        )
    }
    updateTestDriveStatus = async (req, res) => {
        const { id } = req.params
        const { status } = req.body

        const testDrive = await TestDrive.findById(id)

        if (!testDrive) {
            const error = new Error("Test drive request not found")
            error.statusCode = 404
            throw error
        }

        testDrive.status = status
        await testDrive.save()

        return res.status(200).json(
            collection.success("Test drive status updated successfully", testDrive)
        )
    }
}
module.exports = new testDriveController()

