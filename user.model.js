const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        length:[2,'Username must be at least 2 characters long'],
    },
    email:{
        type: String,
        required: true,
        unique: true,
        trim: true,
        lenth:[5,'Email must be at least 5 characters long'],
    },
    password:{
        type: String,
        required: true,
        trim: true,
        length:[5,'Password must be at least 5 characters long'],
    }
})


const User = mongoose.model('User', userSchema);

module.exports = User;