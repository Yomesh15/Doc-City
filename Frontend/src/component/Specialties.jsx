import React from "react";
import "../css/specialties.css";
import { useNavigate } from "react-router-dom";

const specialtiesData = [
  { name: "Cardiologist", icon: "❤️" },
  { name: "Neurologist", icon: "🧠" },
  { name: "Dermatologist", icon: "🧴" },
  { name: "Orthopedic", icon: "🦴" },
  { name: "Hematologist", icon: "🩸" },
  { name: "Dentist", icon: "🦷" }
];

export const Specialties = () => {
  const navigate = useNavigate();

  const totop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <section className="specialties">
      <h2 className="section-title">Top Specialties</h2>

      <div className="specialties-container">
        {specialtiesData.map((item, index) => (
          <div
            key={index}
            className="specialty-card"
            onClick={() => {
              navigate(`/doctors?specialty=${item.name}`)
              totop()
            }
            }
            style={{ cursor: "pointer" }}
          >
            <div className="icon">{item.icon}</div>
            <h3>{item.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};