import { useState } from "react";
import './SearchBar.css'
const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch(query);
  };

  return (
    <div className="Searchbar">
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Buscar películas o series..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit" className="btn">Buscar</button>
      
    </form>
    </div>
  );
};

export default SearchBar;