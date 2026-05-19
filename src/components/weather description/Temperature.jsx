import React from "react";

const Temperature = ({temp,description}) => {
  return (
    <div className="flex text-center items-center  w-fit  p-5 ">
      <h1 className="text-5xl font-bold">{temp}</h1>
      <div className="flex flex-col pt-2">
        <span className="text-3xl self-start ">°c</span>
        <p className="text-xl ">{description}</p>
      </div>
    </div>
  );
};

export default Temperature;
