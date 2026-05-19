import React from "react";
import Temperature from "./Temperature";
import TempInfo from "./TempInfo";

const WeatherInfo = ({temp,humidity,wind,feelsLike,description}) => {
  return (
    <div className=" w-full p-10 flex justify-between px-20 py-25 ">
      <Temperature temp ={temp} description ={description} />
      <TempInfo humidity={humidity} wind ={wind} feelsLike ={feelsLike} />
    </div>
  );
};

export default WeatherInfo;
