const jwt = require("jsonwebtoken")
require("dotenv").config()

const SECRET_KEY = process.env.JWT_SECRET_KEY
const REFRESH_SECRET_KEY = process.env.JWT_SECRET_KEY_REFRESH

class JWTService {
    // sign = (payload) => {
    //     return jwt.sign(payload, JWT_SECRET_KEY)
    // }
    // verify = (token) => {
    //     return jwt.verify(token, JWT_SECRET_KEY)
    // }

    signAccessToken = (payload) => {
        return jwt.sign(payload, SECRET_KEY, { expiresIn: "15m" })
    }
    verifyAccessToken = (token) => {
        return jwt.verify(token, SECRET_KEY)
    }
    signRefreshToken = (payload) => {
        return jwt.sign(payload, REFRESH_SECRET_KEY, { expiresIn: "7d" })
    }
    verifyRefreshToken = (token) => {
        return jwt.verify(token, REFRESH_SECRET_KEY)
    }

}
module.exports = new JWTService