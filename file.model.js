const mongoose = require('mongoose');
const User = require('./user.model');

const fileSchema = new mongoose.Schema({
    path: {
        type: String,
        required: [true, 'File path is required'],},
        
        originalName: {
        type: String,
        required: [true, 'Original file name is required'],},

        User:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: [true, 'Associated user is required'],}
});

const File = mongoose.model('File', fileSchema);

module.exports = File;