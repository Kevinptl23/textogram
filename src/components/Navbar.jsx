import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [dark, setDark] = useState(false);

  const darkHandler = () => {
    setDark(!dark);
  };

  // Navbar style based on dark mode
  const navStyle = {
    backgroundColor: dark ? "#343a40" : "#f8f9fa",
    color: dark ? "white" : "black",
    transition: "all 0.3s ease",
  };

  return (
    <>
      <nav
        className={`navbar navbar-expand-lg ${
          dark ? "navbar-dark bg-dark" : "navbar-light bg-light"
        }`}
        style={navStyle}
      >
        <div className="container-fluid">
          {/* Navbar brand */}
          <Link className="navbar-brand fw-bold" to="/">
            TextUtils
          </Link>

          {/* Toggle button for small screens */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar links */}
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">
                  About
                </Link>
              </li>
            </ul>

            {/* Dark mode switch */}
            <div className="form-check form-switch text-nowrap">
              <input
                onChange={darkHandler}
                className="form-check-input"
                type="checkbox"
                id="darkModeSwitch"
                checked={dark}
              />
              <label
                className="form-check-label"
                htmlFor="darkModeSwitch"
                style={{ color: dark ? "white" : "black" }}
              >
                Dark mode
              </label>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
