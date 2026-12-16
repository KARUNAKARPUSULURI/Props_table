import React from "react";

const SearchBar = ({ value }) => {
  return (
    <div>
      <input type="search" placeholder={`search ${value.toLowerCase()}`} />
    </div>
  );
};

export default SearchBar;
