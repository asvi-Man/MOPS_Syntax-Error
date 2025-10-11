import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import logoIcon from "../assets/logo.png"; // upload just the icon image here
import heroImage from "../assets/hero.png"; // right side illustration image

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-left">
          <img src={logoIcon} alt="MOPS Icon" className="logo-icon" />
          <div className="logo-text">
            <span className="brand-main">MOPS</span>
            <span className="brand-sub">Medical OnChain Patient System</span>
          </div>
        </div>

        <div className="navbar-right">
          <button className="signup-btn" onClick={() => navigate("/signup")}>
            Sign Up
          </button>
          <button className="login-btn" onClick={() => navigate("/login")}>
            Login
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="intro-section">
        <div className="intro-left">
          <h1>
            YOUR REPORTS<br />ON YOUR FINGERPRINTS.
          </h1>
          <p>Decentralized Medical Records on the Blockchain</p>
          <div className="intro-buttons">
            <button className="get-started-btn" onClick={() => navigate("/signup")}>
              Get Started
            </button>
            <button className="learn-more-btn" onClick={() => navigate("/signup")}>
              Learn More
            </button>
          </div>
        </div>

        <div className="intro-right">
          <img src={heroImage} alt="Medical Blockchain Graphic" className="hero-img" />
        </div>
      </section>
    </div>
  );
}
