import React, { useState, useEffect } from "react";
import axios from "axios";
import SearchBar from "./components/SearchBar";
import BookCard from "./components/BookCard";

const App = () => {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchBooks("programming"); 
  }, []);

  const fetchBooks = async (title) => {
    if (!title.trim()) return;
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(`https://openlibrary.org/search.json?title=${title}`);
      const allBooks = response.data.docs || [];
      const filtered = allBooks.filter((book) =>
        book.title?.toLowerCase().includes(title.toLowerCase())
      );

      setBooks(allBooks);
      setFilteredBooks(filtered);
    } catch (err) {
      setError("Failed to fetch books. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 p-6">
      <h1 className="text-3xl font-bold text-center text-blue-800 mb-8"> Book Finder</h1>
      <SearchBar onSearch={fetchBooks} />

      {loading && <p className="text-center text-lg text-blue-700 mt-5">Loading...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      {!loading && !error && (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
          {(filteredBooks.length > 0 ? filteredBooks : books).map((book, index) => (
            <BookCard key={index} book={book} />
          ))}
        </div>
      )}
    </div>
  );
};

export default App;
