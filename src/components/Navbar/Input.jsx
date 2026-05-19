import React, { useState } from "react";
import SearchButton from "./SearchButton";

const Input = ({ setCitySearch, citySearch, onSearch }) => {
  const typeCity = (e) => {
    setCitySearch(e.target.value);
    console.log(citySearch);
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter") onSearch();
  };
  return (
    <div className="flex text-center justify-center items-center p-4">
      <input
        onChange={typeCity}
        onKeyDown={handleKeyDown}
        type="text"
        value={citySearch}
        placeholder="Enter city Name"
        className="bg-gray-100 text-black rounded border-2 border-transparent px-3 py-1 hover:border-gray-600  overflow-hidden "
      />
      <SearchButton onSearch={onSearch} />
    </div>
  );
};

export default Input;
