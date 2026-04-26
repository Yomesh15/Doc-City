import React from "react";
import "../css/about.css";

const About = () => {
  return (
    <div className="about-container">

      {/* 🔷 Hero Section */}
      <div className="about-hero">
        <h1>About Doc-City</h1>
        <p>
          Your trusted platform to discover, connect, and book appointments
          with top doctors across multiple cities.
        </p>
      </div>

      {/* 🔷 Intro */}
      <div className="about-intro">
        <p>
          Doc-City is a modern healthcare platform designed to simplify the
          way people find doctors. Whether you're searching by city,
          specialty, or doctor name, we make the process fast and reliable.
        </p>
      </div>

      {/* 🔷 Cards */}
      <div className="about-cards">
        <div className="card">
          <h3>Our Mission</h3>
          <p>Make healthcare accessible and easy for everyone.</p>
        </div>

        <div className="card">
          <h3>Our Vision</h3>
          <p>Connect patients with the best doctors in every city.</p>
        </div>

        <div className="card">
          <h3>Our Goal</h3>
          <p>Provide fast, secure, and reliable doctor booking services.</p>
        </div>
      </div>

      {/* 🔷 Features Section */}
      <div className="about-features">
        <h2>Why Choose Us?</h2>

        <div className="features-grid">
          <div className="feature">
            <h4>🔍 Smart Search</h4>
            <p>Find doctors by city, specialty, or name instantly.</p>
          </div>

          <div className="feature">
            <h4>⚡ Fast Booking</h4>
            <p>Book appointments in just a few clicks.</p>
          </div>

          <div className="feature">
            <h4>⭐ Verified Doctors</h4>
            <p>We list trusted and experienced professionals.</p>
          </div>

          <div className="feature">
            <h4>📍 Multi-City Access</h4>
            <p>Explore doctors across multiple cities easily.</p>
          </div>
        </div>
      </div>

      {/* 🔷 Stats Section */}
      <div className="about-stats">
        <div className="stat">
          <h2>500+</h2>
          <p>Doctors</p>
        </div>

        <div className="stat">
          <h2>20+</h2>
          <p>Cities</p>
        </div>

        <div className="stat">
          <h2>1000+</h2>
          <p>Appointments</p>
        </div>
      </div>

    </div>
  );
};

export default About;