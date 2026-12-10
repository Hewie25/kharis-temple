import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <div className="header">
      <div className="container">
        <Link to="/" className="logo" onClick={closeMenu}>
          ICGC <span>Kharis Temple</span>
        </Link>
        <span
          className="menu-toggle"
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? "×" : "☰"}
        
        </span>
        <nav
          className={`nav${isOpen ? " open" : ""}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          <Link to="/about" className="links" onClick={closeMenu}>About</Link>
          <Link to="/services" className="links" onClick={closeMenu}>Services</Link>
          <Link to="/events" className="links" onClick={closeMenu}>Events</Link>
          <Link to="/gallery" className="links" onClick={closeMenu}>Gallery</Link>
          <Link to="/contact" className="links" onClick={closeMenu}>Contact</Link>
          <Link to="/reachout" className="links" onClick={closeMenu}>Reach Out</Link>
          <Link to="/testimonies" className="links" onClick={closeMenu}>Testimonies</Link>
          <Link to="/recordings" className="links" onClick={closeMenu}>Recordings</Link>
            <Link to="/give" className="links" onClick={closeMenu}><span className="btn btn-sm">Give</span></Link>
        </nav>
      </div>
    </div>
  );
}

export default Nav;
