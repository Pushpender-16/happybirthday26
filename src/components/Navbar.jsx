import React, { useState } from "react";
import "./Navbar.css";
import { useNavigate } from "react-router-dom";
import bero from "../assets/bero.gif"
import logo from "../assets/logo.png"

const Navbar = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuClick = (path) => {
    navigate(path);
    setMenuOpen(false);
  };

  return (
    <>
      <nav id="home" >
        <div className="">
          {/* <span style={{ color: "red" }}> Su</span>Priya */}
          <img src={"https://1000logos.net/wp-content/uploads/2023/06/Thor-Logo-2011.png"}  width={150} alt="" />
          {/* <img src={"https://w0.peakpx.com/wallpaper/628/447/HD-wallpaper-stormbreaker-storm-breaker-thor.jpg"} height={50} width={100} alt="" /> */}
        </div>

        <div className="l">
          <ul>
            <li className="li"><a href="#">Home</a></li>
            <li className="li"><a href="#about">About</a></li>
            <li className="li"><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="b">
          {/* MENU BUTTON */}
          <div className={`menu-container ${menuOpen ? "active" : ""}`}>
            <button
              className={`menu-btn ${menuOpen ? "active" : ""}`}
              onClick={() => setMenuOpen(!menuOpen)}
              title="Menu"
            >
              <div className="hamburger">
                <span
                  className="line  line1"
                  style={{ padding: "0px", margin: "0px", marginLeft: "0px" }}
                ></span>
                <span
                  className="line line2"
                  style={{ padding: "0px", margin: "0px", marginLeft: "0px" }}
                ></span>
                <span
                  className="line line3"
                  style={{ padding: "0px", margin: "0px", marginLeft: "0px" }}
                ></span>
              </div>
            </button>

            {/* DROPDOWN MENU */}
            {menuOpen && (
              <div className="dropdown-menu">
                <button
                  className="menu-item"
                  onClick={() => handleMenuClick("/reels")}
                >
                  <span className="icon">🎬</span>
                  <span className="label">Reels</span>
                </button>
                <button
                  className="menu-item"
                  onClick={() => handleMenuClick("/camera")}
                >
                  <span className="icon">📷</span>
                  <span className="label">Camera</span>
                </button>
                <button
                  className="menu-item"
                  onClick={() => handleMenuClick("/gallery")}
                >
                  <span className="icon">🖼️</span>
                  <span className="label">Gallery</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
