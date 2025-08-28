const mongoose = require('mongoose');


const authorNamesSchema = new mongoose.Schema({
    id: Number,
    FullName: String,
});

 module.exports = mongoose.model('author',authorNamesSchema);