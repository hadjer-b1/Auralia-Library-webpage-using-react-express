const express = require('express'); 
const mongoose = require('mongoose'); // import mongoose to connect to MongoDB

require('dotenv').config();
const connectDB = require('./config/db'); // import the connectDB function to connect to the database

const cors = require('cors');

const app = express();
const PORT = 5000; //process.env.PORT_backend;

// Middleware
app.use(cors()); // cors middleware to allow the front-end to access the back-end
app.use(express.json()); // body parser middleware to parse JSON requests
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`); // log the request method and URL, i added this for debugging
  next();
});

// Connect to MongoDB
connectDB(); // connect to the database using the connectDB function


// i need to add routes here
const bookRoutes = require('./routes/route'); // import the book routes
app.use('/', bookRoutes); // use the book routes
// Error
app.use((req, res) => {
    res.status(404).send('Route not found!'); // handle 404 errors
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`); // start the server and log the port
});


// the files added here are structured as follows:
// - config
//   - db.js
// - models
//   - Book.js
// - routes
//   - route.js