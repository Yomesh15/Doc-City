import axios from "axios";
import React, { useState } from "react";
import "../css/admin/adddoctor.css";

export const AddDoctor = () => {
  const [form, setForm] = useState({
    name: "",
    specialty: "",
    city: "",
    rating: "",
    experience: "",
    about: "",
    fees: "",
    availability: {
      days: "",
      timing: "",
    },
    clinic: {
      name: "",
      address: "",
    },
    education: "",
    previousHospitals: "",
    languages: "",
    image: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleNested = (e, field) => {
    setForm({
      ...form,
      [field]: {
        ...form[field],
        [e.target.name]: e.target.value,
      },
    });
  };

  const addDoctor = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:2006/api/doctor/adddoctor", {
        ...form,
        availability: {
          days: form.availability.days.split(","),
          timing: form.availability.timing,
        },
        education: form.education.split(","),
        previousHospitals: form.previousHospitals.split(","),
        languages: form.languages.split(","),
      });

      alert("Doctor Added ✅");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="form-container">
      <form className="doctor-form" onSubmit={addDoctor}>
        <h2>Add Doctor</h2>

        <input name="name" placeholder="Name" onChange={handleChange} required />
        <input name="specialty" placeholder="Specialty" onChange={handleChange} required />
        <input name="city" placeholder="City" onChange={handleChange} required />
        <input name="rating" type="number" placeholder="Rating" onChange={handleChange} />
        <input name="experience" placeholder="Experience (e.g. 5 yrs)" onChange={handleChange} />
        <input name="fees" type="number" placeholder="Fees" onChange={handleChange} />

        <textarea name="about" placeholder="About Doctor" onChange={handleChange} />

        <input
          name="days"
          placeholder="Available Days (Mon,Tue)"
          onChange={(e) => handleNested(e, "availability")}
        />
        <input
          name="timing"
          placeholder="Timing (10AM - 2PM)"
          onChange={(e) => handleNested(e, "availability")}
        />

        <input
          name="name"
          placeholder="Clinic Name"
          onChange={(e) => handleNested(e, "clinic")}
        />
        <input
          name="address"
          placeholder="Clinic Address"
          onChange={(e) => handleNested(e, "clinic")}
        />

        <input
          name="education"
          placeholder="Education (comma separated)"
          onChange={handleChange}
        />

        <input
          name="previousHospitals"
          placeholder="Previous Hospitals (comma separated)"
          onChange={handleChange}
        />

        <input
          name="languages"
          placeholder="Languages (comma separated)"
          onChange={handleChange}
        />

        <input name="image" placeholder="Image URL" onChange={handleChange} />

        <button type="submit">Add Doctor</button>
      </form>
    </div>
  );
};