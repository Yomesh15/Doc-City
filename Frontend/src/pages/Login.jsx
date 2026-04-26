import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";
import "../css/login.css";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "Patient",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRoleChange = (role) => {
    setForm({
      ...form,
      role,
    });
  };

  const handleLogin = async () => {
  try {
    const res = await axios.post(
      "http://localhost:2006/api/user/login",
      form
    );

    console.log("LOGIN RESPONSE:", res.data); 
    
    localStorage.setItem("user", JSON.stringify(res.data.user));

    console.log("STORED USER:", localStorage.getItem("user"));

    navigate("/");
    window.location.reload();

  } catch (error) {
    console.log(error);
  }
};

  return (
    <div className="login-container">
      <div className="login-box">

        <h2 className="login">Login</h2>

        <input
          type="email"
          placeholder="Enter your email"
          onChange={handleChange}
          name="email"
          value={form.email}
          required
        />

        <input
          type="password"
          placeholder="Enter your password"
          onChange={handleChange}
          name="password"
          value={form.password}
          required
        />

        {/* ROLE SELECTION */}
        <div className="role-box">
          <label>
            <input
              type="radio"
              name="role"
              checked={form.role === "Patient"}
              onChange={() => handleRoleChange("Patient")}
            />
            Patient
          </label>

          <label>
            <input
              type="radio"
              name="role"
              checked={form.role === "Doctor"}
              onChange={() => handleRoleChange("Doctor")}
            />
            Doctor
          </label>

          <label>
            <input
              type="radio"
              name="role"
              checked={form.role === "Admin"}
              onChange={() => handleRoleChange("Admin")}
            />
            Admin
          </label>
        </div>

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
};


export default Login;