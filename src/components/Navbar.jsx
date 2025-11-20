import React from "react";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">ColorMatch AI</h1>
      <ul className="nav-links">
        <li>Color Analysis</li>
        <li>Capsule Palettes</li>
        <li>Stylists</li>
        <li>Make-up | Skin care</li>
      </ul>
      <div className="icons">
        <span>🛒</span>
        <span>👤</span>
      </div>
    </nav>
  );
}
