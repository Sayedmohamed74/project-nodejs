const mongoose = require("mongoose");
const validator = require("validator");
const { validate } = require("./course.model");
const userSchema = new mongoose.Schema({   
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        validate:[validator.isEmail,'Please enter a valid email']
    },
    password: {
        type: String,
        required: true
    },
    token: {
        type: String
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    avatar: {
        type: String,
        default: 'uploads/avater.png'
    }
});
module.exports = mongoose.model("user", userSchema);