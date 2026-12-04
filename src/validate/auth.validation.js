const { body } = require("express-validator");
const validate = require("../middlewares/validate");
const User = require("../models/User");

const signupValidation = [
    // name, email, password
    // body, body, body
    body("name")
        .not().isEmpty().withMessage("Name is required")
        .isString().withMessage("Name must be string"),

    body("email")
        .not().isEmpty().withMessage("email is required")
        .isEmail().withMessage("Invalid Email"),

    body("password")
        .not().isEmpty().withMessage("password is required")
        .isStrongPassword().withMessage("Weak password"),

    validate
];

const loginValidation = [
    body("email")
        .notEmpty().withMessage("Email is required")
        .isEmail().withMessage("Invalid email format"),

    body("password")
        .notEmpty().withMessage("Password is required")
        .isString().withMessage("Password must be a string"),

    validate
]

module.exports = {
    signupValidation,
    loginValidation
}