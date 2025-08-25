import React, { useState } from "react";
import { Link } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";


const Navbar = () => {
  const [show, setShow] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo */}
      <h2 className="logo">VIVEK</h2>

      {/* Desktop Menu */}
      <ul className={`nav-links ${show ? "nav-active" : ""}`}>
        <li><Link to="/" onClick={() => setShow(false)}>Home</Link></li>
        <li><Link to="/about" onClick={() => setShow(false)}>About</Link></li>
        <li><Link to="/resume" onClick={() => setShow(false)}>Resume</Link></li>
        <li><Link to="/projects" onClick={() => setShow(false)}>Projects</Link></li>
        <li><Link to="/contact" onClick={() => setShow(false)}>Contact</Link></li>
      </ul>

      {/* Hamburger Icon */}
      <GiHamburgerMenu
        className="hamburger"
        onClick={() => setShow(!show)}
      />
    </nav>
  );
};

export default Navbar;
