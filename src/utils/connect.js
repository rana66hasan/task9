
const mongoose = require("mongoose")

const connectDB = async (app) => {
    try {
        const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/car-api"
        await mongoose.connect(MONGODB_URI)
        console.log("Connected to MongoDB")

        if (app) {
            const PORT = process.env.PORT || 5000
            app.listen(PORT, () => {
                console.log(`Server is running on port ${PORT}`)
            })
        }

    } catch (error) {
        console.error("Error connecting to MongoDB:", error.message)
        process.exit(1)
    }
}

module.exports = connectDB
