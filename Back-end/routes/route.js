const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');


// add router 
router.get('/',bookController.getAllBooks);
router.get('/books/:title', bookController.getBookByTitle);
router.post('/books', bookController.addNewBook);
router.put('/books/:id', bookController.updateBook);
router.delete('/books/:id', bookController.deleteBook);
router.get('/books/genre/:genre', bookController.getBookByGenre);
router.get('/books/filter',bookController.getBookByGenre);
router.get('/books/search/:url', bookController.getBookByURL);

module.exports = router;