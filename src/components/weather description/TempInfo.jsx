import React from "react";

const TempInfo = ({humidity,feelsLike,wind}) => {
  return (
    <div className="self-center  ">
      <h3>{`Feels like : ${feelsLike}°c`}</h3>
      <h3>{`Humidity:${humidity}%`}</h3>
    <h3>{`Wind ${wind} miles/h`}</h3>
    </div>
  );
};

export default TempInfo;
