import React, { useEffect, useState } from "react";
import "../Weather.css";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Weather = () => {
  const [city, setCity] = useState("London");
  const [search, setSearch] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bg, setBg] = useState("sunny");

  useEffect(() => {
    getWeather(city);
  }, []);

  const getBackground = (code, isDay) => {
    if (!isDay) return "night";

    if (code === 0) return "sunny";

    if ([1, 2, 3].includes(code))
      return "cloudy";

    if (
      [51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)
    )
      return "rain";

    if ([71, 73, 75, 85, 86].includes(code))
      return "snow";

    if ([95, 96, 99].includes(code))
      return "storm";

    if ([45, 48].includes(code))
      return "fog";

    return "sunny";
  };

  const getWeather = async (cityName) => {
    try {
      setLoading(true);

      const geo = await fetch(
  `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1`
);

const geoData = await geo.json();

// 👇 Add this line here
console.log(geoData.results);

if (!geoData.results) {
  alert("City not found");
  setLoading(false);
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
        feels: data.current.apparent_temperature,
        wind: data.current.wind_speed_10m,
        code: data.current.weather_code,
        isDay: data.current.is_day,
      });

      setBg(
        getBackground(
          data.current.weather_code,
          data.current.is_day
        )
      );

      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  const searchCity = () => {
    if (!search) return;
    setCity(search);
    getWeather(search);
    setSearch("");
  };

  if (loading) {
  return <h2>Loading weather...</h2>;
}

  return (
  <>
    <Navbar />

    <div className={`weather-page ${bg}`}>

      <div className="overlay">

        <div className="container py-5">

          <h1 className="display-3 fw-bold text-white">
            Live Weather
          </h1>

          <div className="d-flex gap-3 my-4">

            <input
              className="form-control"
              placeholder="Search city..."
              value={search}
              onChange={(e)=>setSearch(e.target.value)}
            />

            <button
              className="btn btn-info"
              onClick={searchCity}
            >
              Search
            </button>

          </div>

          {weather && (

            <div className="row">

              <div className="col-lg-6">

                <div className="glass p-4">

                  <h2>{weather.city}</h2>

                  <h5>{weather.country}</h5>

                  <h1 className="display-1">
                    {weather.temp}°C
                  </h1>

                  <h5>
                    Feels Like {weather.feels}°C
                  </h5>

                </div>

              </div>

              <div className="col-lg-6">

                <div className="glass p-4">

                  <div className="row text-center">

                    <div className="col-6 mb-4">
                      <h2>{weather.humidity}%</h2>
                      <p>Humidity</p>
                    </div>

                    <div className="col-6 mb-4">
                      <h2>{weather.wind}</h2>
                      <p>Wind km/h</p>
                    </div>

                    <div className="col-12">
                      <h2>{weather.code}</h2>
                      <p>Weather Code</p>
                    </div>

                  </div>

                </div>

              </div>

            </div>

          )}

        </div>

      </div>

    </div>
    <Footer />
    </>
  );
};

export default Weather;