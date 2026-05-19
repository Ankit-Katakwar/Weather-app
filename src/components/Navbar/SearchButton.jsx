import React from "react";

const SearchButton = ({ city }) => {
  const cityName = ()=>{
    console.log(city)

  }
  return (
    <div>
      <button onClick={cityName} className="rounded bg-gray-200 ml-0.5 px-3 py-1.5 active:scale-90 hover:bg-gray-500">{`Search `}</button>
    </div>
  );
};

export default SearchButton;
