require("dotenv").config()
const hashService = require("../utils/hashService")
const User = require("../models/User")
const connectDB = require("../utils/connect")

const createAdmin = async () => {
    await connectDB()
    const adminExists = await User.findOne({ role: "admin" })
    if (adminExists) {
        throw new Error("Admin already exists")
    }
    const data = {
        email: process.env.ADMIN_EMAIL,
        name: process.env.ADMIN_NAME,
        password: process.env.ADMIN_PASSWORD,
        role: "admin"
    }
    data.password=await hashService.hash(data.password)
    await User.create(data)
}
createAdmin()
    .then(() => {
        console.log("Admin created successfully")
    })
    .catch((err) => {
        console.log("Error creating admin:", err.message)
    })
    .finally(() => {
        console.log("Finished creating admin")
    })
