import React, { useState } from "react";
import "../css/contact.css";
import { toast } from "react-toastify";
import axios from "axios"
import {useNavigate} from "react-router-dom"

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:2006/api/user/contact", form)

      toast.success(res.data.message || "Message sent Successfully");

      navigate("/")
    } catch (error) {
      console.log(error)
      toast.error(error.response?.data?.message || "Failed to Message");
    }
  };

  return (
    <div className="contact-wrapper">

      <div className="contact-card">

        {/* LEFT SIDE - INFO */}
        <div className="contact-info">
          <h2>Contact Us</h2>
          <p>
            Have questions or need help booking a doctor?
            We're here to help you.
          </p>

          <div className="info-item">
            <span>📧</span>
            <p>support@doccity.com</p>
          </div>

          <div className="info-item">
            <span>📞</span>
            <p>+91 9876543210</p>
          </div>

          <div className="info-item">
            <span>📍</span>
            <p>Your City, India</p>
          </div>
        </div>

        {/* RIGHT SIDE - FORM */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Send Message</h3>

          <div className="input-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Message</label>
            <textarea
              name="message"
              placeholder="Write your message..."
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type="submit">Send Message</button>
        </form>

      </div>

    </div>
  );
};

export default Contact;