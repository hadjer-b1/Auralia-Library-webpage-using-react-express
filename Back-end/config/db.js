const mongoose = require('mongoose'); //mongoose is an ODM (Object Data Modeling) library for MongoDB and Node.js
// it provides a schema-based solution to model the application data
const uri = process.env.DB_URI;
//the differnce between url and uri 
//is that url is the connection string
//and it stands for Uniform Resource Locator
//while uri is the connection string with options
//and it stands for Uniform Resource Identifier


const connectDB = async () => {
    try {
        await mongoose.connect(uri, {
            useNewUrlParser: true, // Use the new URL parser,  to avoid deprecation warnings, where parse mean 
            useUnifiedTopology: true, // Use the new unified topology layer, to provide a more robust and efficient connection
        });
        console.log('MongoDB connected successfully!');
    } catch (error) {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    }
    };
module.exports = connectDB;
