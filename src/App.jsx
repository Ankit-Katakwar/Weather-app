import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import WeatherInfo from "./components/weather description/WeatherInfo";
import axios from "axios";
import env from "env";

const App = () => {
  const [temp, setTemp] = useState(0);
  const [city, setCity] = useState("");
  const [citySearch, setCitySearch] = useState("");
  const [description, setDescription] = useState("");
  const [feelsLike, setFeelsLike] = useState("");
  const [humidity, setHumidity] = useState("");
  const [wind, setWind] = useState(0);
  const handleWeather = async () => {
    const weatherData = await axios(
      `https://api.openweathermap.org/data/2.5/weather?q=${citySearch}&appid=${import.meta.env.VITE_API_KEY}&units=metric`,
    );
    setTemp(weatherData.data.main.temp);
    setCity(weatherData.data.name);
    setDescription(weatherData.data.weather[0].description);
    setFeelsLike(weatherData.data.main.feels_like);
    setHumidity(weatherData.data.main.humidity);
    setWind(weatherData.data.wind.speed);
    console.log(weatherData.data.wind.speed);
  };

  return (
    <div className="">
      <Navbar
        setCitySearch={setCitySearch}
        citySearch={citySearch}
        city={city}
        onSearch={handleWeather}
      />
      <WeatherInfo
        temp={temp}
        description={description}
        feelsLike={feelsLike}
        humidity={humidity}
        wind={wind}
      />
    </div>
  );
};

export default App;
