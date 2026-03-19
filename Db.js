const  mongoose = require('mongoose');

function connectdb(){
    mongoose.connect(process.env.MONGODB_URI).then(()=>{
        console.log('Connected to MongoDB');
    })
}

module.exports = connectdb;
     