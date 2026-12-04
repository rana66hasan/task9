const mongoose = require('mongoose')

const own=(req , id)=>{
    return id.equals(req.user._id)
}

module.exports = own