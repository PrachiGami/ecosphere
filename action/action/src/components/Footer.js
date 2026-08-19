import React from "react";
import "../footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="container">

        <div className="row">

          {/* Logo */}

          <div className="col-md-4 mb-4">

            <h2 className="footer-logo">
              🌍 EcoSphere
            </h2>

            <p>
              Protecting our planet through
              weather insights, pollution
              monitoring and climate awareness.
            </p>

          </div>

          {/* Quick Links */}

          <div className="col-md-2 mb-4">

            <h5>Quick Links</h5>

            <ul className="list-unstyled">

              <li><a href="/">Home</a></li>

              <li><a href="/weather">Weather</a></li>

              <li><a href="/">Pollution</a></li>

              <li><a href="/">Climate News</a></li>

            </ul>

          </div>

          {/* Company */}

          <div className="col-md-3 mb-4">

            <h5>Company</h5>

            <ul className="list-unstyled">

              <li><a href="/">About</a></li>

              <li><a href="/">Contact</a></li>

              <li><a href="/">Privacy Policy</a></li>

              <li><a href="/">Terms</a></li>

            </ul>

          </div>

          {/* Contact */}

          <div className="col-md-3 mb-4">

            <h5>Contact</h5>

            <p>📧 ecosphere@gmail.com</p>

            <p>📍 India</p>

            <div className="socials">

              <a href="/">🌐</a>

              <a href="/">📘</a>

              <a href="/">📷</a>

              <a href="/">🐦</a>

            </div>

          </div>

        </div>

        <hr />

        <div className="text-center">

          © 2026 EcoSphere | Made with ❤️ for Climate Action

        </div>

      </div>

    </footer>
  );
}

export default Footer;