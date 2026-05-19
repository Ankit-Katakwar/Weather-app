import React, { useState } from "react";
import SearchButton from "./SearchButton";

const Input = () => {
  const [city, setCity] = useState("");
  const typeCity = (e) => {
    setCity(e.target.value);
  };
  return (
    <div className="flex text-center justify-center items-center p-4">
      <input
        onChange={typeCity}
        type="text"
        placeholder="Enter city Name"
        className="bg-gray-100 text-black rounded border-2 border-transparent px-3 py-1 hover:border-gray-600  overflow-hidden "
      />
      <SearchButton city = {city} />
    </div>
  );
};

export default Input;
