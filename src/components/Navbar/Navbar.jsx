import React from "react";
import CityName from "./CityName";
import Input from "./Input";

const Navbar = ({city}) => {
  return (
    <div className="bg-gray-400 p-8 flex justify-between box-border ">
      <CityName city ={city} />
      <Input />
    </div>
  );
};

export default Navbar;
