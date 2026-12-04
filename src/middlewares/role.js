const collection = require("../utils/collection")
const auth = require("./auth.middleware")

const role = (role) => {
    return (req, res, next) => {
        const roles = req.user.role
        if (roles!==role) {
            return res.status(401).json(
                collection.error("Access denied")
            )
        }

        next()
    }
}
const authRole = (roles) => [auth, role(roles)]

module.exports = authRole