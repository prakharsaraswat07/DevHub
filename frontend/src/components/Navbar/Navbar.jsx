
import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="logo">D</div>
        <h2>DevHub</h2>
      </div>

      <div className="navbar-search">
    <input
        type="text"
        placeholder="Search or jump to..."
    />
    <span className="search-shortcut">/</span>
    </div>

      <div className="navbar-right">
        <button className="create-btn">+ Create</button>
        <button className="notification-btn" aria-label="Notifications">
  🔔
        </button>

        <div className="profile">
          <img
            src="https://github.com/github.png"
            alt="Profile"
          />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
