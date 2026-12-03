
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <div className="footer-logo">⇄</div>
          <h3>File Transfer</h3>
          <p>
            Simple, fast and direct file sharing
            between your devices.
          </p>
        </div>

        <div className="footer-links">
          <div>
            <h4>PROJECT</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <a
              href="https://github.com/vivek02-xo/file-transfer"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>

          <div>
            <h4>EXPLORE</h4>
            <Link to="/#devices">Connect Devices</Link>
            <Link to="/#transfers">Transfer Files</Link>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} File Transfer</span>
        <span>Built with React, Node.js & WebRTC</span>
      </div>
    </footer>
  );
};

export default Footer;
