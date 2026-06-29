import "./App.css";
import React, { useState } from "react";
import SearchBar from "./component/SearchBar";
import WeatherCard from "./component/WeatherCard";
import ForecastCard from "./component/ForecastCard";
import CurrentTemp from "./component/CurrentTemp";
import weatherData from "./weatherData.js";

// console.log(weatherData);
// console.log(weatherData[0].city);

export default function App() {
  const [click, onSearch] = useState("");

  return (
    <div className="App">
      <SearchBar onSearch={onSearch} />
      <CurrentTemp />
      <h1>today weather</h1>
      {weatherData.map((item) => {
        console.log(item.visibility);
        // console.log(item.city);
        if (click === item.city) {
          return (
            <WeatherCard
              city={item.city}
              temp={item.temp}
              windSpeed={item.windSpeed}
              rainy={item.rainy}
              visibility={item.visibility}
            />
          );
        }
      })}

      <h1>forecast</h1>
      <section className="forecast">
        <ForecastCard />
      </section>
    </div>
  );
}

