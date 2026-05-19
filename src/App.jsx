import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import WeatherInfo from "./components/weather description/WeatherInfo";
import axios from "axios";

const App = () => {
  const [temp, setTemp] = useState(0);
  const [city, setCity] = useState("");
  const [description, setDescription] = useState("");
  const [feelsLike, setFeelsLike] = useState("");
  const [humidity, setHumidity] = useState("");
  const [wind, setWind] = useState(0);
  const handleWeather = async () => {
    const weatherData = await axios(
      "https://api.openweathermap.org/data/2.5/weather?q=London&appid=56f63f6fc0b406a818afe79520011dc0&units=metric",
    );
    setTemp(weatherData.data.main.temp);
    setCity(weatherData.data.name);
    setDescription(weatherData.data.weather[0].description);
    setFeelsLike(weatherData.data.main.feels_like);
    setHumidity(weatherData.data.main.humidity);
    let wind = weatherData.data.wind.speed * 1.609344;
    setWind(wind.toFixed(2));
    console.log(weatherData.data.wind.speed);
  };
  useEffect(() => {
    handleWeather();
  }, []);

  return (
    <div className="">
      <Navbar city={city} />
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
