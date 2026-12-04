const { validationResult } = require("express-validator")
const collection = require("../utils/collection");

const validate = (req, res, next) => {
    const errors = validationResult(req);

    if(!errors.isEmpty()) {
        return res.status(400).json(
            collection.error("Input Validation Error", 
                errors.array().map(e => ({ 
                    field: e.path,
                    message: e.msg
                }))
            )
        )
    }

    next()
}

module.exports = validate