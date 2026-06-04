import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col">
          <h4>What we do</h4>
          <ul>
            <li>Save wildlife and wild places</li>
            <li>Bring people closer to nature</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Get involved</h4>
          <ul>
            <li><a href="#!">Become a member</a></li>
            <li><a href="#!">Take action for wildlife</a></li>
            <li><a href="#!">Visit</a></li>
            <li><a href="#!">Volunteer</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>The Animal Planet</h4>
          <ul>
            <li><a href="#!">About us</a></li>
            <li><a href="#!">Contact us</a></li>
            <li><a href="#!">Privacy Policy</a></li>
            <li><a href="#!">Accessibility statement</a></li>
            <li><a href="#!">Safeguarding Commitment Statement</a></li>
          </ul>
        </div>

        <div className="footer-brand">
          <div className="footer-logo">
            <span>ANIM</span><span className="logo-a">A</span><span>L</span>
            <div className="logo-planet">PLANET</div>
          </div>
          <p className="footer-tagline">Connecting people with the wild.</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2024 The Animal Planet. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
