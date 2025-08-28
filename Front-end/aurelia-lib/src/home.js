import "./home.css";
import React, { useEffect, useState } from "react";
import GenreMultiSelect from "./components/GenreMultiSelect";

const Home = () => {
  const PORT = 5000; // just type it in the url
  const [books, setBooks] = useState([]);
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    genre: [],
    url: "",
  });
  const [search, setSearch] = useState("");
  const [response, setResponse] = useState("");
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [filterGenres, setFilterGenres] = useState([]);

  // show all books when the page loads
  useEffect(() => {
    fetch(`http://localhost:${PORT}/`)
      .then((res) => res.json())
      .then((data) => setBooks(data))
      .catch((error) => setResponse("Error fetching books:", error.message));
  }, []);

  // the function to handle search input change
  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };
  /*-----------fetch books from the database-----------*/
  // the function to add a new book
  const handleChange = (e) => {
    setNewBook({ ...newBook, [e.target.name.trim()]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    /* const bookToSubmit = {
    ...newBook,
    genre: selectedGenres, 
  };*/
    try {
      const response = await fetch(`http://localhost:${PORT}/books`, {
        method: "POST",
        headers: { "Content-Type": "application/json" }, // set the content type to JSON
        body: JSON.stringify({
          title: newBook.title,
          author: newBook.author,
          genre: selectedGenres,
          url: newBook.url,
        }),
      });
      const savedBook = await response.json();
      if (response.ok) {
        setBooks([...books, savedBook.Book]); // add the new book to the books array
        setResponse("Book added successfully");
        setNewBook({ title: "", author: "", genre: [] });
        setSelectedGenres([]);
      } else {
        console.error("Server error:", response.statusText);
      }
    } catch (error) {
      console.error("Error saving book:", error);
    }
  };
  // fetch a book
  const fetchBook = async () => {
    try {
      const res = await fetch(
        `http://localhost:${PORT}/books/${encodeURIComponent(search)}`
      );

      if (!res.ok) {
        setResponse("Book not found or error");
        setBooks([]);
      } else {
        setBooks([await res.json()]);
      }
    } catch (err) {
      setResponse("Book not found or error: " + err.message);
      setBooks([]);
    }
  };

  /*Update book in the database
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:${PORT}/books/${newBook.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newBook.title, author: newBook.author }),
      });
      const updatedBook = await res.json();
      setBooks(
        books.map((book) =>
          book.id === parseInt(newBook.id) ? updatedBook : book
        )
      );
      setResponse(" Book updated successfully");
      setNewBook({ id: "", title: "", author: "" });
    } catch (err) {
      setResponse("Error updating book: " + err.message);
    }
  };*/

  // delete book
  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:${PORT}/books/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setBooks(books.filter((book) => book._id !== id));
        setResponse("Book deleted successfully");
      } else {
        console.error("Failed to delete book");
      }
    } catch (error) {
      console.error("Error deleting book:", error.message);
    }
  };
  // show again all books after searching for a book
  const handleShowAllBooks = () => {
    fetch(`http://localhost:${PORT}/`)
      .then((res) => res.json())
      .then((data) => {
        setBooks(data);
        setSearch("");
      })
      .then(() => setResponse(""))
      .catch((error) => setResponse("Error fetching books:", error.message));
  };
  // fetch books by genre
  /*const fetchBookByGenre = async () => {
    try {
      const genre = search.trim().toLowerCase();
      const res = await fetch(
        `http://localhost:${PORT}/books/genre/${encodeURIComponent(genre)}`
      );

      if (!res.ok) {
        setResponse("Genre not found or error");
        setBooks([]);
      } else {
        const booksByGenre = await res.json();
        setBooks(booksByGenre);
        setResponse(`Books in genre: ${genre}`);
      }
    } catch (err) {
      setResponse("Error fetching books by genre: " + err.message);
      setBooks([]);
    }
  };*/
  // handle filter by genre
  const handleFilter = async () => {
    try {
      const query = filterGenres
        .map((g) => `genre=${encodeURIComponent(g)}`)
        .join("&");
      const res = await fetch(`http://localhost:${PORT}/books/filter?${query}`);
      const data = await res.json();
      setBooks(data);
    } catch (err) {
      console.error("Filtering error:", err);
      setResponse("Error filtering books: " + err.message);
    }
  };

  return (
    <div className="main">
      <a href="/">
        <h1 className="title">Aurelia Library</h1>
      </a>
      <div className="container">
        <div className="Search-Library">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search for books..."
              value={search}
              onChange={handleSearchChange}
            />

            <div className="search-buttons">
              <button type="submit" onClick={fetchBook} className="search-btn">
                Search
              </button>
              <button
                type="button"
                onClick={handleShowAllBooks}
                className="show-all-btn"
              >
                Show All Books
              </button>
            </div>
          </div>
          <div className="search-genre">
            <GenreMultiSelect
              selectedGenres={filterGenres}
              setSelectedGenres={setFilterGenres}
              label="Filter by Genre"
              className="genre-select"
            />
            <button type="button" onClick={handleFilter} className="filter-btn">
              Filter
            </button>
          </div>
          <div className="book-list">
            {books.map(
              /* map through the books array and display each book*/
              (book) => (
                <div key={book._id} className="book-card">
                  <div className="book-cover">
                    <h2 className="book-title">{book.title}</h2>
                    <p className="book-author">by {book.author}</p>
                  </div>
                  <h2 className="book-title">{book.title}</h2>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(book._id)}
                  >
                    Delete{" "}
                  </button>
                  <button
                    className="visit"
                    onClick={() => {
                      if (book.url) {
                        window.open(book.url, "_blank");
                      } else {
                        console.log("No URL added!");
                      }
                    }}
                  >
                    Visit
                  </button>
                </div>
              )
            )}
          </div>
        </div>
        <div className="Add-New-Book">
          <h1>Add New Book</h1>
          <form onSubmit={/*newBook.title ? handleUpdate :*/ handleSubmit}>
            <input
              type="text"
              name="title"
              value={newBook.title}
              onChange={handleChange}
              placeholder="Book Title"
              required
            />
            <input
              type="text"
              name="author"
              value={newBook.author}
              onChange={handleChange}
              placeholder="Author Name"
              required
            />
            <input
              type="text"
              name="URL"
              value={newBook.url}
              onChange={handleChange}
              placeholder="Book URL"
            />
            <GenreMultiSelect
              selectedGenres={selectedGenres}
              setSelectedGenres={setSelectedGenres}
              label="Select Genre(s)"
            />
            <button type="submit">{newBook.id ? "Update" : "Add"}</button>
          </form>
          {response && (
            <p style={{ color: response.includes("Error") ? "red" : "green" }}>
              {response}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
export default Home;
