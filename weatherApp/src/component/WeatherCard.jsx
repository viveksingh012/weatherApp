import React from "react";

function WeatherCard(props) {
  return (
    <div className="weather-card">
      <span>{props.temp}</span>
      <span>{props.windSpeed}</span>
      <span>{props.rainy}</span>
      <span>{props.visibility}</span>
    </div>
  );
}
export default WeatherCard;
