const Car = require("../models/Car")
const collection = require("../utils/collection")

class carController {
    getCars = async (req, res) => {
        const {
            search,
            minPrice,
            maxPrice,
            minYear,
            maxYear,
            fuelType,
            transmission,
            condition,
            isAvailable,
            sortBy,
            order,
            page = 1,
            limit = 10
        } = req.query

        // 1. Filtering
        const filter = {}

        if (search) {
            filter.$or = [
                { brand: { $regex: search, $options: "i" } },
                { model: { $regex: search, $options: "i" } }
            ]
        }

        if (minPrice || maxPrice) {
            filter.price = {}
            if (minPrice) filter.price.$gte = Number(minPrice)
            if (maxPrice) filter.price.$lte = Number(maxPrice)
        }

        if (minYear || maxYear) {
            filter.year = {}
            if (minYear) filter.year.$gte = Number(minYear)
            if (maxYear) filter.year.$lte = Number(maxYear)
        }

        if (fuelType) filter.fuelType = fuelType
        if (transmission) filter.transmission = transmission
        if (condition) filter.condition = condition

        if (isAvailable !== undefined) {
            filter.isAvailable = isAvailable === "true"
        }

        // 2. Sorting
        const allowedSortFields = ["price", "year", "createdAt"]
        const sortField = allowedSortFields.includes(sortBy)
            ? sortBy
            : "createdAt"

        const sortOrder = order === "asc" ? 1 : -1

        // 3. Pagination
        const currentPage = Math.max(1, Number(page) || 1)
        const perPage = Math.min(100, Math.max(1, Number(limit) || 10))
        const skip = (currentPage - 1) * perPage

        // 4. Fetch data
        const cars = await Car.find(filter)
            .sort({ [sortField]: sortOrder })
            .skip(skip)
            .limit(perPage)

        const totalCars = await Car.countDocuments(filter)

        return res.status(200).json(
            collection.success("Cars fetched successfully", {
                cars,
                pagination: {
                    totalCars,
                    currentPage,
                    totalPages: Math.ceil(totalCars / perPage),
                    limit: perPage
                }
            })
        )
    }
    getFeaturedCars = async (req, res) => {
        const cars = await Car.find({ isFeatured: true })
        return res.status(200).json(
            collection.success("Featured cars fetched successfully", cars)
        )
    }
    getCarById = async (req, res) => {
        const { id } = req.params
        const car = await Car.findById(id)
        if (!car) {
            const error = new Error("Car not found")
            error.statusCode = 404
            throw error
        }
        return res.status(200).json(
            collection.success("Car fetched successfully", car)
        )
    }
    createCar = async (req, res) => {
        const car = await Car.create({
            ...req.body,
            createdBy: req.user.id
        })
        return res.status(201).json(
            collection.success("Car created successfully", car)
        )
    }
    updateCar = async (req, res) => {
        const { id } = req.params
        const car = await Car.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        )
        if (!car) {
            const error = new Error("Car not found")
            error.statusCode = 404
            throw error
        }
        return res.status(200).json(
            collection.success("Car updated successfully", car)
        )
    }
    deleteCar = async (req, res) => {
        const { id } = req.params
        const car = await Car.findByIdAndDelete(id)
        if (!car) {
            const error = new Error("Car not found")
            error.statusCode = 404
            throw error
        }
        return res.status(200).json(
            collection.success("Car deleted successfully", car)
        )
    }
    updateAvailability = async (req, res) => {
        const { id } = req.params
        const car = await Car.findById(id)
        if (!car) {
            const error = new Error("Car not found")
            error.statusCode = 404
            throw error
        }
        car.isAvailable = !car.isAvailable
        await car.save()
        return res.status(200).json(
            collection.success("Car availability updated successfully", car)
        )
    }
}

module.exports = new carController()