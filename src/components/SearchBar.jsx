import { useState, useEffect } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const delay = setTimeout(() => {
      onSearch(query);
    }, 500);

    return () => clearTimeout(delay);
  }, [query]);

  return (
    <div className="px-8 mt-4">
      <input
        type="text"
        placeholder="Search movies..."
        className="w-full p-3 rounded-lg bg-gray-800 text-white outline-none"
        onChange={(e) => setQuery(e.target.value)}
      />
    </div>
  );
}