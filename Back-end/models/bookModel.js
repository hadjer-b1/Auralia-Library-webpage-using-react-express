const mongoose = require('mongoose');


// Here we define shema, the models as their indicate are all the kind of tables we have in our database.
const bookSchema = new mongoose.Schema({
    id: Number,
    title: String,
    author: String,
    url: String, 
    genre: [String],
});


module.exports = mongoose.model('Book',bookSchema);

