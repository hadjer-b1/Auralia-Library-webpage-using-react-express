const Book = require("../models/bookModel");
const Author = require("../models/authorModel");


exports.getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();
    if (!books) {
      console.log("There is no Book...");
    } else {
      res.json(books);
    }
  } catch (error) {
    res.status(500).json({ message: "Server error while fetching books" });
  }
};

exports.addNewBook = async (req, res) => {
  try {
      const {title,author, genre }=req.body;
      let newBook = await Book.findOne({ title: title });
      if (!newBook){
       newBook = new Book({
        id: (await Book.countDocuments()) + 1,
        title: req.body.title,
        author: req.body.author,
        genre: req.body.genre,
        url: req.body.URL || "", 
      });
    }

    // look for the author name in Author table
    let newAuthor = await Author.findOne({ FullName: author });

    // add a new author to authorModel
    if (!newAuthor) {
      newAuthor = new Author({
        id: (await Author.countDocuments()) + 1,
        FullName: author,
      });
    }
   
    const saveAuthor = await newAuthor.save();
    const saveBook = await newBook.save();
    res.status(201).json({ Book: saveBook, Author: saveAuthor });
  } catch (error) {
    res.status(500).json({ message: "Error adding new book/author" });
  }
};

exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (book) { 
      book.title = req.body.title || book.title;
      book.author = req.body.author || book.author;
      book.genre = req.body.genre || book.genre;
      book.url = req.body.URL || book.url;
      const updatedBook = await book.save();
      res.json(updatedBook);
    } else {
      res.status(404).send("Book not found");
    }
  } catch (error) {
    res.status(500).json({ message: "Server error while updating book" });
  }
};

exports.deleteBook = async (req, res) => {
  try {
    const removedBook = await Book.findByIdAndDelete(req.params.id);
    if (removedBook) {
      res.json({ message: "Book removed" });
    } else {
      res.status(404).send("Book not found");
    }
  } catch (error) {
    res.status(500).json({ message: "Server error while deleting book" });
  }
};

exports.getBookByTitle = async (req, res) => {
  try {
    const title = decodeURIComponent(req.params.title).trim().toLowerCase();
    const book = await Book.findOne({
        title: { $regex: `^${title}$`, $options: 'i' } 
      });
    if (book) {
      res.json(book);
    } else {
      res.status(404).send("Book not found");
    }
  } catch (error) {
    res.status(500).json({ message: "Server error while fetching book" });
  }
};

exports.getBookByGenre = async (req,res) => {
  try {
    const genre = decodeURIComponent(req.params.genre).trim().toLowerCase();
    const books = await Book.find({
      genre: { $regex: `^${genre}$`, $options: 'i' } 
    });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: "Server error while fetching books" });
  }
};

exports.getBookByFilter = async (req, res) => {
  try {
    const genres = req.query.genre; //instead of params
    const genreFilter = Array.isArray(genres) ? genres : [genres];
    const books = await Book.find({ genre: { $in: genreFilter } });
    res.json(books);
  } catch (err) {
    res.status(500).send("Error filtering books");
  }
};

exports.getBookByURL = async (req, res) => {
  try {
    const url = decodeURIComponent(req.params.url).trim();
    const book = await Book.findOne({ url: { $regex: `^${url}$`, $options: 'i' } });
    if (book) {
      res.json(book);
    } else {
      res.status(404).send("Book not found");
    }
  } catch (error) {
    res.status(500).json({ message: "Server error while fetching book by URL" });
  }
};