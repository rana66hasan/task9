const User = require("../models/User")
const hashServise = require("../utils/hashService")
const jwtService = require("../utils/jwtService")
const collection = require("../utils/collection")

class authController {
    signup = async (req, res) => {
        const { name, email, password, phone } = req.body

        const userfind = await User.findOne({ email })

        if (userfind) {
            return res.status(409).json(
                collection.error("Email already exists")
            )
        }

        const hashedPassword = await hashServise.hash(password)

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            phone
        })

        const accessToken = jwtService.signAccessToken({
            id: user._id,
            email: user.email
        })

        const refreshToken = jwtService.signRefreshToken({
            id: user._id,
            email: user.email
        })

        user.refreshToken = refreshToken
        await user.save()

        const userData = user.toObject()
        delete userData.password
        delete userData.refreshToken

        return res.status(201).json(
            collection.success("Account created successfully", {
                user: userData,
                accessToken,
                refreshToken
            })
        )
    }
    login = async (req, res) => {
        const { email, password } = req.body

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(401).json(
                collection.error("Invalid email or password")
            )
        }

        const isMatch = await hashServise.compare(password, user.password)

        if (!isMatch) {
            return res.status(401).json(
                collection.error("Invalid email or password")
            )
        }

        const accessToken = jwtService.signAccessToken({
            id: user._id,
            email: user.email
        })

        const refreshToken = jwtService.signRefreshToken({
            id: user._id,
            email: user.email
        })

        user.refreshToken = refreshToken
        await user.save()

        const userData = user.toObject()
        delete userData.password
        delete userData.refreshToken

        return res.status(200).json(
            collection.success("Login successful", {
                user: userData,
                accessToken,
                refreshToken
            })
        )
    }
    refreshToken = async (req, res) => {
        const { refreshToken } = req.body

        if (!refreshToken) {
            return res.status(400).json(
                collection.error("Refresh token is required")
            )
        }

        let decoded

        try {
            decoded = jwtService.verifyRefreshToken(refreshToken)
        } catch (error) {
            return res.status(401).json(
                collection.error("Invalid or expired refresh token")
            )
        }

        const user = await User.findOne({
            _id: decoded.id,
            refreshToken: refreshToken
        })

        if (!user) {
            return res.status(401).json(
                collection.error("Invalid refresh token")
            )
        }

        const accessToken = jwtService.signAccessToken({
            id: user._id,
            email: user.email
        })

        const newRefreshToken = jwtService.signRefreshToken({
            id: user._id,
            email: user.email
        })

        user.refreshToken = newRefreshToken
        await user.save()

        return res.status(200).json(
            collection.success("Tokens refreshed successfully", {
                accessToken,
                refreshToken: newRefreshToken
            })
        )
    }
    logout = async (req, res) => {
        const user = await User.findById(req.user._id)
        user.refreshToken = null
        await user.save()
        return res.status(200).json(
            collection.success("Logged out successfully")
        )
    }
    getProfile = async (req, res) => {
        const user = req.user.toObject()
        delete user.password

        return res.status(200).json(
            collection.success("Profile fetched successfully", user)
        )
    }

    updateProfile = async (req, res) => {
        const { name, email, phone, avatar } = req.body
        const user = await User.findByIdAndUpdate(
            req.user.id,
            {
                name,
                email,
                phone,
                avatar
            },
            {
                new: true,
                runValidators: true
            }
        ).select("-password")
        if (!user) {
            return res.status(404).json(
                collection.error("User not found")
            )
        }
        return res.status(200).json(
            collection.success("Profile updated successfully", user)
        )
    }

}
module.exports = new authController()