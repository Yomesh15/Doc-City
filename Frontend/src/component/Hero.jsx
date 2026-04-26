import React, { useState } from "react";
import "../css/hero.css";
import { useNavigate } from "react-router-dom";

export const Hero = () => {
  const navigate = useNavigate();

  const [city, setCity] = useState("");
  const [search, setSearch] = useState("");

  const handleSearch = () => {
    let query = [];

    if (city) query.push(`city=${city}`);
    if (search) query.push(`search=${search}`);

    const queryString = query.join("&");

    navigate(`/doctors?${queryString}`);
  };

  return (
    <section className="hero">
      <div className="hero-container">
        
        <div className="hero-content">
          <h1>
            Find the Best Doctors <br /> in Your City
          </h1>
          <p>
            Book appointments with trusted doctors near you. 
            Filter by city, specialization, and availability.
          </p>

          <div className="hero-search">
            <input
              type="text"
              placeholder="Search city (e.g. Jaipur)"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />

            <input
              type="text"
              placeholder="Search doctor "
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button onClick={handleSearch}>Search</button>
          </div>
        </div>

        <div className="hero-image">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/3774/3774299.png" 
            alt="doctor" 
          />
        </div>

      </div>
    </section>
  );
};