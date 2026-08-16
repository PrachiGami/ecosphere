import React, { useState, useEffect } from "react";
import "../Weather.css";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Weather2 = () => {
  const [city, setCity] = useState("London");
  const [search, setSearch] = useState("");
  const [weather, setWeather] = useState(null);
  const [bg, setBg] = useState("sunny");

  useEffect(() => {
    getWeather(city);
  }, []);

  const getBackground = (code, isDay) => {
    if (!isDay) return "night";

    if (code === 0) return "sunny";

    if ([1, 2, 3].includes(code)) return "cloudy";

    if ([45, 48].includes(code)) return "fog";

    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return "rain";

    if ([71, 73, 75, 85, 86].includes(code)) return "snow";

    if ([95, 96, 99].includes(code)) return "storm";

    return "sunny";
  };

  const weatherInfo = (code) => {
    switch (code) {
      case 0:
        return { text: "Sunny", icon: "☀️" };

      case 1:
      case 2:
      case 3:
        return { text: "Cloudy", icon: "☁️" };

      case 45:
      case 48:
        return { text: "Fog", icon: "🌫️" };

      case 51:
      case 53:
      case 55:
      case 61:
      case 63:
      case 65:
      case 80:
      case 81:
      case 82:
        return { text: "Rainy", icon: "🌧️" };

      case 71:
      case 73:
      case 75:
      case 85:
      case 86:
        return { text: "Snow", icon: "❄️" };

      case 95:
      case 96:
      case 99:
        return { text: "Storm", icon: "⛈️" };

      default:
        return { text: "Clear", icon: "🌤️" };
    }
  };

  const getWeather = async (cityName) => {
    try {
      const geo = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1`
      );

      const geoData = await geo.json();

      if (!geoData.results) {
        alert("City not found");
        return;
      }

      const place = geoData.results[0];

      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,is_day,wind_speed_10m`
      );

      const data = await weatherRes.json();

      setWeather({
        city: place.name,
        country: place.country,
        temp: data.current.temperature_2m,
        humidity: data.current.relative_humidity_2m,
        wind: data.current.wind_speed_10m,
        feels: data.current.apparent_temperature,
        code: data.current.weather_code,
        isDay: data.current.is_day,
      });

      setBg(
        getBackground(
          data.current.weather_code,
          data.current.is_day
        )
      );
    } catch (err) {
      console.log(err);
    }
  };

  const searchCity = () => {
    if (search === "") return;

    setCity(search);
    getWeather(search);
    setSearch("");
  };

  const info = weather ? weatherInfo(weather.code) : null;

  return (
    <>
      <Navbar />

      <div className={`weather-page ${bg}`}>
        <div className="weather-overlay">
          <div className="container py-5">

            <h1 className="text-center display-2 text-white fw-bold mb-5">
              🌍 Climate Action Dashboard
            </h1>

            <div className="row justify-content-center mb-5">
              <div className="col-lg-7">
                <div className="input-group">
                  <input
                    className="form-control form-control-lg"
                    placeholder="Enter a city (e.g., Mumbai, Delhi, London)"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                          searchCity();
                        }
                      }} 
                  />

                  <button
                    className="btn btn-warning btn-lg"
                    onClick={searchCity}
                  >
                    Search
                  </button>
                </div>
              </div>
            </div>

            {/* Loading Weather text completely removed */}

          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Weather2;