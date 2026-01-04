const mongoose = require('mongoose');

function connectDB() { 
    mongoose.connect(process.env.MONGO_URI).then(() => { 
        console.log('Connected to MongoDB Atlas ');
    }).catch((err) => { 
        console.log('Failed to connect to MongoDB', err);
    })
}

module.exports = connectDB;