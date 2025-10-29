import React from "react";

const BookCard = ({ book }) => {
  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : "https://via.placeholder.com/150x200?text=No+Cover";

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 flex flex-col items-center hover:scale-105 transition-transform">
      <img src={coverUrl} alt={book.title} className="w-40 h-52 rounded-md object-cover mb-3" />
      <h2 className="text-lg font-semibold text-center text-gray-800">{book.title}</h2>
      <p className="text-sm text-gray-600 mt-1">{book.author_name?.[0] || "Unknown Author"}</p>
      <p className="text-sm text-gray-500">{book.first_publish_year || "N/A"}</p>
    </div>
  );
};

export default BookCard;
