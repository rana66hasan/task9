require("dotenv").config()
const error= require("./middlewares/error")
const express = require("express")
const morgan = require("morgan")
const notFound = require("./middlewares/notFound")
const connectDB = require("./utils/connect")
const app = express()
const { limiter } = require("./middlewares/limiter")

app.use(express.json())
app.use(morgan("dev"))
app.use(limiter)
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to AutoVault API",
    })
})
app.use("/api/admin", require("./routes/admin.routes"))
app.use("/api/auth", require("./routes/auth.routes"))
app.use("/api/cars", require("./routes/car.routes"))
app.use("/api/test-drives", require("./routes/testDrive.routes"))
app.use(notFound)
app.use(error)

connectDB(app)



