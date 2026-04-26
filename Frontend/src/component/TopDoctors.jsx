import React, { useEffect, useState } from "react";
import "../css/topdoctors.css";
import axios from "axios"
import { useNavigate } from "react-router-dom"


export const TopDoctors = () => {
  const navigate = useNavigate()
  const [doctorsData, setdoctorsData] = useState([])


  const totop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }


  useEffect(() => {
    const fetchdata = async () => {
      try {
        const res = await axios.get("http://localhost:2006/api/doctor/alldoctors")
        setdoctorsData(res.data.data)
      } catch (error) {
        console.log(error);
      }
    }
    fetchdata()
  }, [])

  return (
    <section className="featured">
      <h2 className="section-title">Featured Doctors</h2>

      <div className="doctor-container">
        {doctorsData.slice(0, 4).map((doc) => (
          <div className="doctor-card" key={doc._id}>

            <img src={doc.image} alt="doctor" className="tdimg" />

            <h3>{doc.name}</h3>
            <p className="specialty">{doc.specialty}</p>
            <p className="city">{doc.city}</p>

            <div className="rating">⭐ {doc.rating}</div>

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
        ))}
      </div>
    </section>
  );
};