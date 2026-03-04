import React, { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [term, setTerm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(term);
  };
  return (
    <form onSubmit={handleSubmit} className="flex gap-2 justify-center mb-4">
      <input
        type="text"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Search movies..."
        className="input !border-red-600 hover:!border-red-700 focus:!border-red-700 active:!border-red-700 outline-none ring-0"
      />
      <button
        type="submit"
        className="btn bg-red-600 border border-red-600 hover:border-red-700 focus:border-red-700"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;
