const User = require("../models/User")
const Car = require("../models/Car")
const TestDrive = require("../models/TestDrive")
const collection = require("../utils/collection")

class adminController {
    getStats = async (req, res) => {

        const availableCars = await Car.countDocuments({ isAvailable: true })
        const soldCars = await Car.countDocuments({ isAvailable: false })
        const totalUsers = await User.countDocuments({ role: "user" })
        const pendingRequests = await TestDrive.countDocuments({ status: "Pending" })

        return res.status(200).json(
            collection.success("Admin Stats", {
                availableCars,
                soldCars,
                totalUsers,
                pendingRequests
            })
        )
    }
    getUsers = async (req, res) => {
        const users = await User.find({ role: "user" }).select("-password")

        return res.status(200).json(
            collection.success("Users fetched successfully", users)
        )
    }

}
module.exports = new adminController()