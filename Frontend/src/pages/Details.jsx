import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../css/details.css";

export const Details = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const res = await axios.get(
          `http://localhost:2006/api/doctor/doctor/${id}`
        );
        setDoctor(res.data.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [id]);

  const handleBookAppointment = () => {
    navigate(`/bookappointment/${doctor._id}`);
  };

  if (loading) return <h2>Loading...</h2>;
  if (!doctor) return <h2>Doctor not found</h2>;

  return (
    <div className="details-container">
      <div className="details-card">

        <img
          src={doctor.image || "https://via.placeholder.com/150"}
          alt={doctor.name}
          className="doctor-img"
        />

        <h2 className="doctor-name">{doctor.name}</h2>

        <p><span>Specialty:</span> {doctor.specialty}</p>
        <p><span>City:</span> {doctor.city}</p>
        <p><span>Rating:</span> ⭐ {doctor.rating}</p>
        <p><span>Experience:</span> {doctor.experience}</p>

        {/* ✅ UPDATED BUTTON */}
        <button className="book-btn" onClick={handleBookAppointment}>
          Book Appointment
        </button>

        <p><span>Fees:</span> ₹{doctor.fees}</p>

        <p><span>Available:</span> {doctor.availability?.days?.join(", ")}</p>
        <p><span>Timing:</span> {doctor.availability?.timing}</p>

        <p><span>Clinic:</span> {doctor.clinic?.name}</p>
        <p><span>Address:</span> {doctor.clinic?.address}</p>

        <p><span>Languages:</span> {doctor.languages?.join(", ")}</p>

        <p><span>About:</span> {doctor.about}</p>

        <p><span>Education:</span></p>
        <ul>
          {doctor.education?.map((edu, i) => (
            <li key={i}>{edu}</li>
          ))}
        </ul>

        <p><span>Previous Hospitals:</span></p>
        <ul>
          {doctor.previousHospitals?.map((hosp, i) => (
            <li key={i}>{hosp}</li>
          ))}
        </ul>

      </div>
    </div>
  );
};