import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../css/navbar.css";

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );
  const [dropdown, setDropdown] = useState(false);

  const totop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setDropdown(false);
  };

  return (
    <div className="navbar">

      <div className="logo">
        <h1>Doc-City</h1>
      </div>

      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      <div className={`middle ${menuOpen ? "active" : ""}`}>
        <ul>
          <Link to="/" className="link" onClick={totop}><li>Home</li></Link>
          <Link to="/about" className="link" onClick={totop}><li>About</li></Link>
          <Link to="/doctors" className="link" onClick={totop}><li>Doctors</li></Link>
          <Link to="/contact" className="link" onClick={totop}><li>Contact</li></Link>
        </ul>
      </div>

      <div className={`end ${menuOpen ? "active" : ""}`}>

        {user ? (
          <div className="profile">
            <span onClick={() => setDropdown(!dropdown)}>👤</span>

            {dropdown && (
              <div className="dropdown">
                <p className="username">
                  {user.name}
                </p>

                <hr />

                <li onClick={handleLogout}>Logout</li>
              </div>
            )}
          </div>
        ) : (
          <>
            <Link to="/login"><button>Login</button></Link>
            <Link to="/signup"><button>Signup</button></Link>
          </>
        )}

      </div>
    </div>
  );
};