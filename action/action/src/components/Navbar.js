import React from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../images/Ecosphere logo.jpeg";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg custom-navbar">

      <div className="container">

      <Link className="navbar-brand" to="/">
  <img
    src={logo}
    alt="EcoSphere Logo"
    className="logo"
  />
  Ecosphere
</Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <NavLink className="nav-link" to="/" end>
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/weather">
                Weather
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/pollution">
                Pollution
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/climate">
                Climate News
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/about">
                About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link contact-btn" to="/contact">
                Contact
              </NavLink>
            </li>

          </ul>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;