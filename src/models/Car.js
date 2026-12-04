const mongoose = require("mongoose")

const carSchema = new mongoose.Schema(
    {
        brand: {
            type: String,
            required: true,
            trim: true
        },
        model: {
            type: String,
            required: true,
            trim: true
        },
        year: {
            type: Number,
            required: true
        },
        price: {
            type: Number,
            required: true,
            min: 0
        },
        mileage: {
            type: Number,
            required: true,
            min: 0
        },
        fuelType: {
            type: String,
            required: true
        },
        transmission: {
            type: String,
            required: true
        },
        condition: {
            type: String,
            enum: ["New", "Used"],
            required: true
        },
        color: {
            type: String,
            required: true
        },
        isAvailable: {
            type: Boolean,
            default: true
        },
        isFeatured: {
            type: Boolean,
            default: false
        },
        images: {
            type: [String],
            default: []
        },
        description: {
            type: String,
            required: true
        },
        specifications: {
            engine: String,
            horsepower: Number,
            seats: Number
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
)

const Car = mongoose.model("Car", carSchema)

module.exports = Car
