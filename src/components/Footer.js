import React from "react";
import "./Footer.css";

function Footer() {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="footer" id="footer">

      {/* Logo */}
      <div className="footer-logo">
        <h1>
          <span>L</span>akshaya
        </h1>

        <p>
          Artificial Intelligence & Data Science Student
        </p>
      </div>

      {/* Navigation Links */}
      <div className="footer-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      {/* Social Links */}
      <div className="footer-social">

        <a
          href="https://github.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>

        <a
          href="https://www.instagram.com/lakshaya.ravi?igsh=MnNvdnZtbG14ejNv"
          target="_blank"
          rel="noopener noreferrer"
        >
          Instagram
        </a>

        <a href="mailto:rlakshaya1002@gmail.com">
          Email
        </a>

      </div>

      {/* Divider */}
      <hr />

      {/* Bottom Section */}
      <div className="footer-bottom">

        <p>
          © 2026 Lakshaya R. All Rights Reserved.
        </p>

        <button
          className="top-btn"
          onClick={scrollTop}
          aria-label="Back to top"
        >
          ↑
        </button>

      </div>

    </footer>
  );
}

export default Footer;