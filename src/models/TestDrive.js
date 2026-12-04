const mongoose = require("mongoose")

const testDriveSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        carId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Car",
            required: true
        },
        requestedDate: {
            type: Date,
            required: true
        },
        status: {
            type: String,
            enum: ["Pending", "Approved", "Completed", "Cancelled"],
            default: "Pending"
        },

        notes: {
            type: String,
            trim: true
        }
    },
    {
        timestamps: true
    }
)

const TestDrive = mongoose.model("TestDrive", testDriveSchema)

module.exports = TestDrive
