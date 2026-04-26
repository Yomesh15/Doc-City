import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "../css/appointment.css"

export const BookAppointment = () => {
  const { id } = useParams(); // doctorId
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);
  const [formData, setFormData] = useState({
    patientName: "",
    phone: "",
    problem: "",
    date: "",
    time: "",
  });

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const res = await axios.get(
          `http://localhost:2006/api/doctor/doctor/${id}`
        );
        setDoctor(res.data.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchDoctor();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:2006/api/appointments/book",
        {
          ...formData,
          doctorId: id,
        }
      );

      toast.success("Appointment Booked Successfully ✅");
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error("Error booking appointment ❌");
    }
  };

  if (!doctor) return <h2>Loading...</h2>;

  return (
    <div className="book-container">
      <div className="book-card">
        <h2>Book Appointment with {doctor.name}</h2>

        <form onSubmit={handleSubmit} className="book-form">

          <input
            type="text"
            name="patientName"
            placeholder="Your Name"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            onChange={handleChange}
            required
          />

          <textarea
            name="problem"
            placeholder="Describe your problem"
            onChange={handleChange}
            required
          />

          <div className="row">
            <input
              type="date"
              name="date"
              onChange={handleChange}
              required
            />

            <input
              type="time"
              name="time"
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit">Confirm Booking</button>
        </form>
      </div>
    </div>
  );
};
