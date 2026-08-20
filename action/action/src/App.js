import "./App.css";
import Footer from "./components/Footer";

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Weather from "./components/Weather";
import Weather2 from "./components/Weather2";
import Pollution from "./components/Pollution";
import News from "./components/News";
import About from "./components/About";
import Contact from "./components/Contact";

function Home() {
  return (
    <div className="app">

      {/* Navbar */} 

      <nav className="navbar navbar-expand-lg custom-navbar">

        <div className="container">

          <Link className="navbar-brand" to="/">
            🌍 EcoSphere
          </Link>

          <ul className="navbar-nav ms-auto">

            <li>
              <Link className="nav-link active" to="/">
                Home
              </Link>
            </li>

            <li>
              <Link className="nav-link" to="/weather">
                Weather
              </Link>
            </li>

            <li>
              <Link className="nav-link" to="/pollution">
                Pollution
              </Link>
            </li>

            <li>
              <a className="nav-link" href="#">
                Climate News
              </a>
            </li>

            <li>
              <a className="nav-link" href="#">
                About
              </a>
            </li>

            <li>
              <a className="nav-link" href="#">
                Contact
              </a>
            </li>

          </ul>

        </div>

      </nav>

      {/* Hero */}

      <div className="hero">

        <div className="overlay">

          <div className="left">

            <h1>Protect Our Planet 🌍</h1>

            <p>
              Live Weather • Air Pollution • Climate News
            </p>

            <input
              type="text"
              placeholder="Search Your City..."
            />

            <Link to="/weather">
               <button>Explore</button>
                   </Link>

          </div>

        </div>

      </div>

      <div className="features-section">

  <div className="container">

    <h2 className="section-title">
      Our Features
    </h2>

    <div className="row">

      <div className="col-md-3 mb-4">

        <div className="feature-card">

          <div className="feature-icon">🌤</div>

          <h4>Live Weather</h4>

          <p>
            Check real-time temperature,
            humidity and wind speed.
          </p>

        </div>

      </div>

      <div className="col-md-3 mb-4">

        <div className="feature-card">

          <div className="feature-icon">🌫</div>

          <h4>Air Pollution</h4>

          <p>
            Monitor AQI, PM2.5 and PM10
            pollution levels.
          </p>

        </div>

      </div>

      <div className="col-md-3 mb-4">

        <div className="feature-card">

          <div className="feature-icon">🌍</div>

          <h4>Climate News</h4>

          <p>
            Stay updated with the latest
            climate and environment news.
          </p>

        </div>

      </div>

      <div className="col-md-3 mb-4">

        <div className="feature-card">

          <div className="feature-icon">📊</div>

          <h4>Analytics</h4>

          <p>
            Visual graphs for weather and
            pollution analysis.
          </p>

        </div>

      </div>

    </div>

  </div>

</div>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
<BrowserRouter basename="/ecosphere">
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/weather" element={<Weather />} />
    <Route path="/pollution" element={<Pollution />} />
    <Route path="/climate" element={<News />} />
    <Route path="/about" element={<About />}/>
    <Route path="/contact" element={<Contact/>}/>
  </Routes>
</BrowserRouter>
  );
}