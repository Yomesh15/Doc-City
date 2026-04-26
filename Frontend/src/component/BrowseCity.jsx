import React from "react";
import "../css/browseCity.css";
import { useNavigate } from "react-router-dom";

const cities = [
  { name: "Jaipur" },
  { name: "Delhi" },
  { name: "Mumbai" },
  { name: "Bangalore" },
  { name: "Hyderabad" },
  { name: "Pune" }
];

export const BrowseCity = () => {
  const navigate = useNavigate();


  const totop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }


  return (
    <section className="city-section">
      <h2 className="section-title">Browse by City</h2>

      <div className="city-container">
        {cities.map((city, index) => (
          <div
            className="city-card"
            key={index}
            onClick={() => {
              navigate(`/doctors?city=${city.name}`)
              totop()
            }
            }
            style={{ cursor: "pointer" }}
          >
            <h3>{city.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};