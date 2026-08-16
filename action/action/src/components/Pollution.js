import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Graph from "./Graph";
import "../Weather.css";

function Pollution() {
const [city, setCity] = useState("Ahmedabad");
const [search, setSearch] = useState("");
const [pollution, setPollution] = useState(null);

useEffect(() => {
  getPollution(city);
}, []);

const getPollution = async (cityName) => {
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

    const pollutionRes = await fetch(
      `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${place.latitude}&longitude=${place.longitude}&current=european_aqi,pm2_5,pm10,carbon_monoxide,nitrogen_dioxide`
    );

    const data = await pollutionRes.json();

    setPollution({
      city: place.name,
      country: place.country,
      aqi: data.current.european_aqi,
      pm25: data.current.pm2_5,
      pm10: data.current.pm10,
      co: data.current.carbon_monoxide,
      no2: data.current.nitrogen_dioxide,
    });

  } catch (err) {
    console.log(err);
  }
};

const searchCity = () => {

  if (search === "") return;

  setCity(search);

  getPollution(search);

  setSearch("");

};

  return (
    <>
      <Navbar />

      <div className="weather-page pollution-bg">

        <div className="weather-overlay">

          <div className="container py-5">

            <h1 className="display-3 fw-bold text-white">
              Air Pollution
            </h1>

            {/* Search */}

            <div className="d-flex gap-3 my-4">

              <input
  className="form-control"
  type="text"
  placeholder="Search City..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      searchCity();
    }
  }}
/>

              <button
  className="btn btn-success"
  onClick={searchCity}
>
  Search
</button>

            </div>

            {/* Pollution Cards */}

            <div className="row">

              <div className="col-lg-6 mb-4">

                <div className="glass p-4">

                  <h2>{pollution?.city}</h2>

                  <h5>{pollution?.country}</h5>

                  <h1 className="display-2">
  {pollution?.aqi}
</h1>

                  <p>Air Quality Index (AQI)</p>

                </div>

              </div>

              <div className="col-lg-6 mb-4">

                <div className="glass p-4">

                  <div className="row text-center">

                    <div className="col-6 mb-3">
                      <h3>{pollution?.pm25}</h3>
                      <p>PM2.5</p>
                    </div>

                    <div className="col-6 mb-3">
                      <h3>{pollution?.pm10}</h3>
                      <p>PM10</p>
                    </div>

                    <div className="col-6">
                      <h3>{pollution?.co}</h3>
                      <p>CO</p>
                    </div>

                    <div className="col-6">
                      <h3>{pollution?.no2}</h3>
                      <p>NO₂</p>
                    </div>

                  </div>

                </div>

              </div>

            </div>

            {/* Graph */}

            <div className="mt-5">

              <h2 className="text-white mb-4">
                24-Hour Pollution Trend
              </h2>

              <div className="row">

                <div className="col-md-4 mb-4">
                  <Graph
                    title="AQI"
                    color="#7CFC00"
                    values={[40,60,55,80,90,70,65]}
                  />
                </div>

                <div className="col-md-4 mb-4">
                  <Graph
                    title="PM2.5"
                    color="#00BFFF"
                    values={[30,45,40,60,70,50,40]}
                  />
                </div>

                <div className="col-md-4 mb-4">
                  <Graph
                    title="PM10"
                    color="#FFA500"
                    values={[20,30,45,65,55,40,30]}
                  />
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Pollution;