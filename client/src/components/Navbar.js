import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Automate Wishes</div>
      <ul className="nav-links">
        <li className="nav-item animated-hover">Home</li>
        <li className="nav-item animated-hover">Features</li>
        <li className="nav-item animated-hover">Gallery</li>
        <li className="nav-item animated-hover">Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;

/* ---- src/components/Navbar.css ---- */
.navbar {
  background: rgba(44, 62, 80, 0.95);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.3rem 2rem;
  box-shadow: 0 6px 32px 0 rgba(20,60,100,0.08);
  border-radius: 12px;
  margin: 1rem;
}

.logo {
  font-size: 2rem;
  font-weight: bold;
  color: #45d6ff;
  letter-spacing: 0.1em;
  font-family: 'Segoe UI', sans-serif;
}

.nav-links {
  list-style: none;
  display: flex;
  gap: 2rem;
  margin: 0;
  padding: 0;
}

.nav-item {
  color: #fff;
  font-size: 1.2rem;
  position: relative;
  cursor: pointer;
  transition: color 0.2s;
}

.nav-item.animated-hover:hover {
  color: #45d6ff;
}

.nav-item.animated-hover::after {
  content: '';
  display: block;
  transform: scaleX(0);
  transition: transform 0.3s;
  border-bottom: 2px solid #45d6ff;
  margin-top: 5px;
}

.nav-item.animated-hover:hover::after {
  transform: scaleX(1);
}