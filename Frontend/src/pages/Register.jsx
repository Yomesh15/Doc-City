import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "../css/register.css"
import {useNavigate} from "react-router-dom"

const Register = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    pin: "",
    role: "user"
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleRoleChange = (role) => {
    setForm({
      ...form,
      role
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:2006/api/user/register",
        form,
        {
          headers: {
            "Content-Type": "application/json"
          }
        }
      );

      toast.success(res.data.message || "Registered Successfully");
      navigate("/login")

      // optional reset
      setForm({
        name: "",
        email: "",
        password: "",
        pin: "",
        role: "user"
      });

    } catch (error) {
      console.log("ERROR RESPONSE:", error.response?.data);
      toast.error(error.response?.data?.message || "Failed to register");
    }
  };

  return (
    <div className="register-container">
      <form className="register-box" onSubmit={handleRegister}>
        <h2 className="ca">Create Account</h2>

        <input
          type="text"
          placeholder="Enter your name..."
          value={form.name}
          name="name"
          onChange={handleChange}
          required
        />

        <input
          type="email"
          placeholder="Enter your email..."
          value={form.email}
          name="email"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          placeholder="Enter your pin..."
          value={form.pin}
          name="pin"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          placeholder="Enter your password..."
          value={form.password}
          name="password"
          onChange={handleChange}
          required
        />

        {/* 🔥 ROLE AS RADIO BUTTONS */}
        <div className="role-section">
          <p>Select Role:</p>

          <label>
            <input
              className="dd"
              type="radio"
              checked={form.role === "Patient"}
              onChange={() => handleRoleChange("Patient")}
            />
            Patient
          </label>

          <label>
            <input
              className="dd"
              type="radio"
              checked={form.role === "Doctor"}
              onChange={() => handleRoleChange("Doctor")}
            />
            Doctor
          </label>

          <label>
            <input
              className="dd"
              type="radio"
              checked={form.role === "Admin"}
              onChange={() => handleRoleChange("Admin")}
            />
            Admin
          </label>
        </div>

        <button type="submit">Signup</button>
      </form>
    </div>
  );
};

export default Register;