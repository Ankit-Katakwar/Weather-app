import React from "react";

const CityName = ({city}) => {
  return (
    <div>
      <h1 className="text-4xl">{city}</h1>
      <h4 className="text-sm flex text-center">Thursday,19 May 2026 |10:55 PM</h4>
    </div>
  );
};

export default CityName;
