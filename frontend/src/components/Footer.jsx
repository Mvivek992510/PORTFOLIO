import React from 'react';
import { FaLinkedin, FaFacebook, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-info">
          <p><strong>Email:</strong> machhivivek17@gmail.com</p>
          <p><strong>Contact:</strong> +91 8866472502</p>
          <p><strong>Location:</strong> Gujarat, India</p>
        </div>

        <div className="footer-socials">
          <a href="https://www.linkedin.com/in/vivek-machhi-2242a9310/" target="_blank" rel="noreferrer">
            <FaLinkedin /> 
          </a>
          <a href="https://www.facebook.com/vivek.machhi.1481" target="_blank" rel="noreferrer">
            <FaFacebook /> 
          </a>
          <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
            <FaInstagram /> 
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
