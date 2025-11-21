import React, { useState } from 'react';
import '../App.css';
import img from '../img/DCA-no-background.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar-holder">
      <div className="logo-img">
        <img src={img} alt="DCA Logo" />
      </div>

      <div className={`nav-links ${isOpen ? 'active' : ''}`}>
        <a href="/home#">Home</a>
        <a href="/home#about-us">About</a>
        <a href="/membership">Membership</a>
        <a href="/sponsors">Sponsors</a>
        <a href="/resources">Resources</a>
        <a href="/events">Events</a>
        <a href="/home#contact-us">Contact Us</a>
      </div>

      <div className="hamburger" onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
};

export default Navbar;
