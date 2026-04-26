import React, { useEffect, useState } from "react";
import "../css/doctors.css";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

export const Doctors = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [specialty, setSpecialty] = useState("");

  const [doctorsData, setDoctorsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(location.search);

    const selectedCity = params.get("city");
    const selectedSpecialty = params.get("specialty");
    const searchQuery = params.get("search");

    if (selectedCity) setCity(selectedCity);
    if (selectedSpecialty) setSpecialty(selectedSpecialty);
    if (searchQuery) setSearch(searchQuery);
    
  }, [location.search]);


  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get("http://localhost:2006/api/doctor/alldoctors");
        setDoctorsData(res.data.data || []);
      } catch (err) {
        setError("Failed to load doctors");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);


  const filteredDoctors = doctorsData.filter((doc) => {
    return (
      (doc.name || "").toLowerCase().includes(search.toLowerCase()) &&
      (city ? (doc.city || "").toLowerCase() === city.toLowerCase() : true) &&
      (specialty ? (doc.specialty || "").toLowerCase() === specialty.toLowerCase() : true)
    );
  });


  const totop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }


  return (
    <section className="doctors-page">

      <h2 className="page-title">Find Doctors</h2>

      <div className="filters">
        <input
          type="text"
          placeholder="Search doctor..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={city} onChange={(e) => setCity(e.target.value)}>
          <option value="">All Cities</option>
          <option>Jaipur</option>
          <option>Delhi</option>
          <option>Mumbai</option>
        </select>

        <select value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
          <option value="">All Specialties</option>
          <option>Cardiologist</option>
          <option>Dermatologist</option>
          <option>Neurologist</option>
          {/* <option>Pediatric</option> */}
          <option>Orthopedic</option>
          <option>Dentist</option>
        </select>
      </div>

      {loading && <p className="loading">Loading doctors...</p>}

      {error && <p className="error">{error}</p>}

      <div className="doctor-list">
        {!loading && filteredDoctors.length > 0 ? (
          filteredDoctors.map((doc) => (
            <div className="doctor-card" key={doc._id}>

              <img
                src={doc.image || "https://via.placeholder.com/100"}
                alt={doc.name}
                className="doctor-img"
              />

              <div className="doc-info">
                <h3>{doc.name}</h3>
                <p className="specialty">{doc.specialty}</p>
                <p className="city">{doc.city}</p>
                <p className="exp">Experience: {doc.experience}</p>
                <div className="rating">⭐ {doc.rating}</div>
              </div>

              <button
                className="book-btn"
                onClick={() => {
                  navigate(`/doctors/${doc._id}`)
                  totop()
                }}
              >
                Check Now
              </button>

            </div>
          ))
        ) : (
          !loading && <p className="no-result">No doctors found</p>
        )}
      </div>

    </section>
  );
};