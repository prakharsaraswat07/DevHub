
import React, { useState, useRef, useEffect } from "react";
import "./Navbar.css";

function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const searchRef = useRef(null);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event) => {
      // Focus search when "/" is pressed
      if (
        event.key === "/" &&
        document.activeElement.tagName !== "INPUT" &&
        document.activeElement.tagName !== "TEXTAREA"
      ) {
        event.preventDefault();
        searchRef.current?.focus();
      }

      // Clear search when Escape is pressed
      if (event.key === "Escape") {
        setSearchQuery("");
        searchRef.current?.blur();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
  };

  const clearSearch = () => {
    setSearchQuery("");
    searchRef.current?.focus();
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="navbar-left">
        <div className="logo">D</div>
        <h2>DevHub</h2>
      </div>

      {/* Search Bar */}
      <div className="navbar-search">

        <span className="search-icon">⌕</span>

        <input
          ref={searchRef}
          type="text"
          value={searchQuery}
          onChange={handleSearch}
          placeholder="Search or jump to..."
          aria-label="Search DevHub"
        />

        {searchQuery ? (
          <button
            className="clear-search"
            onClick={clearSearch}
            aria-label="Clear search"
            type="button"
          >
            ×
          </button>
        ) : (
          <span className="search-shortcut">/</span>
        )}

      </div>

      {/* Right Navigation */}
      <div className="navbar-right">

        <button className="create-btn" type="button">
          + Create
        </button>

        <button
          className="notification-btn"
          aria-label="Notifications"
          type="button"
        >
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
