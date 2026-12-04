
const User = require("../models/User")
const jwtService = require("../utils/jwtService")
const collection = require("../utils/collection")

const auth = async (req, res, next) => {
    try {
        const authorization = req.headers.authorization
        if (!authorization) {
            return res.status(401).json(
                collection.error("Unauthorized")
            )
        }
        const token = authorization.split(" ")[1]
        const decoded = jwtService.verifyAccessToken(token)
        const { id } = decoded
        const user = await User.findById(id)
        if (!user) {
            return res.status(401).json(
                collection.error("Unauthorized")
            )
        }
        req.user = user
        next()
    } catch (error) {
        next(error)
    }
}

module.exports = auth
