import { useState } from "react";
import { Link } from "react-router-dom";

function More() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <div className="header">
      <div className="container">
        <span
          className="menu-toggle"
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? "×" : "more"}
        
        </span>
        <nav
          className={`nav${isOpen ? " open" : ""}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          <Link to="/about" className="links" onClick={closeMenu}>Contact</Link>
          <Link to="/services" className="links" onClick={closeMenu}>Gallery</Link>
          <Link to="/events" className="links" onClick={closeMenu}>Events</Link>
          <Link to="/gallery" className="links" onClick={closeMenu}>Testimonies</Link>
          <Link to="/contact" className="links" onClick={closeMenu}>Service Recordings</Link>
        </nav>
      </div>
    </div>
  );
}

export default More;