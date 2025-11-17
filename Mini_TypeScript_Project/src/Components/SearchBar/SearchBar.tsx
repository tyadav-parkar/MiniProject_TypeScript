import React, { useState} from "react";
import "./SearchBar.css";

interface SearchBarProps {
  onSearch: (term: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [inputValue, setInputValue] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
  };

  const handleSearchClick = () => {
    if (!inputValue.trim()) {
      alert("Please enter a valid input");
      return;
    }
    onSearch(inputValue.trim());
  };

  return (
    <div className="search-container">
      <div className="search-wrapper">
        <input
          type="text"
          placeholder="Search by image ID..."
          value={inputValue}
          onChange={handleChange}
          className="search-input"
        />
        <button className="search-btn" onClick={handleSearchClick}>
          Search
        </button>
      </div>
    </div>
  );
};

export default SearchBar;