import React from "react";
import "../css/footer.css";
import { Link } from "react-router-dom"

const Footer = () => {

  const totop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <Link className="linkk" to={"/"} onClick={() => totop()}><h2>Doc-City</h2></Link>
          <p>Find and book doctors easily in your city.</p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <Link className="linkk2" to={"/"} onClick={() =>  {
            totop()
            totop()
          }}><p>Home</p></Link>
          <Link className="linkk2" to={"/about"} onClick={() => {
            totop()
            totop()
          }}><p>About</p></Link>
          <Link className="linkk2" to={"/contact"} onClick={() =>{
            totop()
            totop()
          }}><p>Contact</p></Link>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: support@doccity.in</p>
          <p>Phone: +91 987643210</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Doc-City | All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;