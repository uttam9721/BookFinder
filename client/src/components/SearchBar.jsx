import React, { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="flex justify-center gap-3">
      <input
        type="text"
        placeholder="Search for a book..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-2/3 sm:w-1/2 p-3 rounded-xl border-2 border-blue-500 focus:outline-none focus:ring focus:ring-blue-300"
      />
      <button
        type="submit"
        className="px-5 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;
