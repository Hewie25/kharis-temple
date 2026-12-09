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
          <NavLink to="/about" className="links" onClick={closeMenu}>About</NavLink>
          <NavLink to="/services" className="links" onClick={closeMenu}>Services</NavLink>
          <NavLink to="/events" className="links" onClick={closeMenu}>Events</NavLink>
          <NavLink to="/gallery" className="links" onClick={closeMenu}>Gallery</NavLink>
          <NavLink to="/contact" className="links" onClick={closeMenu}>Contact</NavLink>
          <NavLink to="/reachout" className="links" onClick={closeMenu}>Reach Out</NavLink>
          <NavLink to="/give" className="links" onClick={closeMenu}><span className="btn btn-sm">Give</span></NavLink>
        </nav>
      </div>
    </div>
  );
}

export default Nav;
