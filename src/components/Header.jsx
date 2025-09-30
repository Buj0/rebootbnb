import React, { useState } from "react";
import { Link } from "react-router-dom";

import logo from "../images/logo.png";
import telegram from "../images/telegramColor.png";
import twitter from "../images/twitterColor.png";

import "../App.css";
function Header() {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen(!open);
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header>
      <div className="container1">
        {/* Left side */}
        <div className="left">
          <Link style={{ textDecoration: "none" }} to="/">
            <div className="header-logo">
              <img src={logo} alt="Logo" className="logo" />
              <p className="title">Reboot</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="nav-links">
            <Link to="/about">About Us</Link>
            <Link to="/partnerships">Partnerships</Link>

            <a style={{color:'#CCCCCC'}}
              onClick={() => {
                scrollToSection("aboutus");
              }}
            >
              Tokenomics
            </a>
            <Link to="/claim">Claim</Link>
                      <Link to="/faq">FAQ</Link>
                      <Link to="/need-help">Need Help?</Link>

          
          </nav>
        </div>

        {/* Right side */}
        <div className="right">
          <div className="icons">
            <a style={{ textDecoration: "none" }} href="">
              <img width="26px" src={telegram} alt="" />
            </a>
            <a style={{ textDecoration: "none" }} href="">
              <img
                style={{ marginRight: "-5px" }}
                width="26px"
                src={twitter}
                alt=""
              />
            </a>
          </div>

          <a href="#trade" className="trade-btn">
            Trade $REBOOT
          </a>
          <div
            className={`burger ${open ? "active" : ""}`}
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>

      {/* mobile dropdown */}
      <div className={`mobile-menu ${open ? "open" : ""}`} id="mobileMenu">
        <Link onClick={() => toggleMenu()} to="/about">
          About Us
        </Link>
        <Link onClick={() => toggleMenu()} to="/partnerships">
          Partnerships
        </Link>

        <a style={{color:'#6f6f6fff'}}
          onClick={() => {
            scrollToSection("aboutus");
            toggleMenu();
          }}
        >
          Tokenomics
        </a>
        <Link onClick={() => toggleMenu()} to="/claim">
          Claim
        </Link>
       <Link onClick={() => toggleMenu()} to="/faq">
          FAQ
        </Link>
        <Link onClick={() => toggleMenu()} to="/need-help">
          Need Help?
        </Link>
        <div style={{ marginTop: 5, display: "flex", gap: "5px" }}>
          <a style={{ textDecoration: "none" }} href="">
            <img width="30px" src={telegram} alt="" />
          </a>
          <a style={{ textDecoration: "none" }} href="">
            <img
              style={{ marginRight: "-5px" }}
              width="30px"
              src={twitter}
              alt=""
            />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
