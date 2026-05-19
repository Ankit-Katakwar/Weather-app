import React from "react";
import CityName from "./CityName";
import Input from "./Input";

const Navbar = ({city ,citySearch,setCitySearch ,onSearch}) => {
  return (
    <div className="bg-gray-400 p-8 flex justify-between box-border ">
      <CityName city ={city} />
      <Input setCitySearch={setCitySearch} citySearch ={citySearch} onSearch={onSearch}/>
    </div>
  );
};

export default Navbar;
